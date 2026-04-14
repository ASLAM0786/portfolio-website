import { codeToHtml } from 'shiki';
import { cn } from '@/lib/utils';

interface CodeBlockProps {
  readonly code: string;
  readonly language: string;
  readonly filename?: string;
  readonly caption?: string;
  readonly className?: string;
}

// Async Server Component — Shiki runs at request/build time, zero client JS.
export default async function CodeBlock({
  code,
  language,
  filename,
  caption,
  className,
}: CodeBlockProps): Promise<React.JSX.Element> {
  const html = await codeToHtml(code.trim(), {
    lang: language,
    themes: {
      light: 'github-light',
      dark: 'github-dark',
    },
  });

  return (
    <figure className={cn('my-6 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800', className)}>
      {filename !== undefined && filename !== '' && (
        <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-50 px-4 py-2 dark:border-zinc-800 dark:bg-zinc-900">
          <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">{filename}</span>
        </div>
      )}
      <div
        className={cn(
          '[&_pre]:overflow-x-auto [&_pre]:p-5 [&_pre]:text-sm',
          '[&_pre]:!bg-transparent',
          // Use CSS variables from Shiki for dual-theme support.
          '[&_code]:!bg-transparent',
          // Light theme: show light variant; Dark theme: show dark variant.
          '[&_.shiki.github-light]:block [&_.shiki.github-dark]:hidden',
          'dark:[&_.shiki.github-light]:hidden dark:[&_.shiki.github-dark]:block'
        )}
        // Shiki outputs pre-sanitized HTML — no user content involved.
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {caption !== undefined && caption !== '' && (
        <figcaption className="border-t border-zinc-100 bg-zinc-50 px-5 py-3 text-xs italic text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
