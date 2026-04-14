'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

interface ArchDiagramProps {
  readonly chart: string;
  readonly title?: string;
  readonly caption?: string;
  readonly className?: string;
}

// Discriminated union prevents impossible states (e.g. isLoading + error coexisting).
type DiagramState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; svg: string }
  | { status: 'error'; message: string };

export default function ArchDiagram({
  chart,
  title,
  caption,
  className,
}: ArchDiagramProps): React.JSX.Element {
  const [state, setState] = useState<DiagramState>({ status: 'idle' });
  const { resolvedTheme } = useTheme();
  const idRef = useRef(`mermaid-${Math.random().toString(36).slice(2)}`);

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });

    import('mermaid')
      .then(({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          // securityLevel: 'strict' prevents XSS via malicious diagram input.
          // htmlLabels: false avoids unsafe HTML in node labels.
          securityLevel: 'strict',
          theme: resolvedTheme === 'dark' ? 'dark' : 'default',
          flowchart: { useMaxWidth: true, htmlLabels: false },
        });

        mermaid
          .render(idRef.current, chart)
          .then(({ svg }) => {
            if (!cancelled) setState({ status: 'success', svg });
          })
          .catch((err: unknown) => {
            if (!cancelled)
              setState({ status: 'error', message: String(err) });
          });
      })
      .catch((err: unknown) => {
        if (!cancelled)
          setState({ status: 'error', message: String(err) });
      });

    return () => {
      cancelled = true;
    };
  }, [chart, resolvedTheme]);

  return (
    <figure
      className={cn('my-8 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800', className)}
      aria-label={title ?? 'Architecture diagram'}
    >
      {state.status === 'loading' || state.status === 'idle' ? (
        <div className="flex min-h-[200px] items-center justify-center bg-surface-1 p-8">
          <span className="text-sm text-zinc-500 dark:text-zinc-400">Loading diagram…</span>
        </div>
      ) : state.status === 'error' ? (
        <div className="min-h-[200px] bg-red-50 p-8 dark:bg-red-950/20">
          <p className="text-sm font-semibold text-red-700 dark:text-red-400">
            Diagram render failed
          </p>
          <pre className="mt-2 text-xs text-red-600 dark:text-red-500">{state.message}</pre>
        </div>
      ) : (
        <div
          className="overflow-x-auto bg-surface-1 p-6 [&_svg]:mx-auto [&_svg]:max-w-full"
          // Mermaid returns pre-sanitized SVG (securityLevel: 'strict').
          // dangerouslySetInnerHTML is the only way to inject rendered SVG.
          dangerouslySetInnerHTML={{ __html: state.svg }}
          aria-hidden="false"
        />
      )}
      {caption !== undefined && caption !== '' && (
        <figcaption className="border-t border-zinc-100 bg-zinc-50 px-6 py-3 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
