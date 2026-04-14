import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';
import type { ADRPreview, ADRStatus } from '@/types/blog';

interface ThinkingSectionProps {
  readonly adrs: readonly ADRPreview[];
}

const statusVariant: Record<ADRStatus, 'accepted' | 'superseded' | 'proposed' | 'deprecated'> = {
  ACCEPTED: 'accepted',
  SUPERSEDED: 'superseded',
  PROPOSED: 'proposed',
  DEPRECATED: 'deprecated',
};

export default function ThinkingSection({ adrs }: ThinkingSectionProps): React.JSX.Element {
  return (
    <section className="border-b border-zinc-200 py-16 dark:border-zinc-800">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">How I Think</h2>
            <p className="mt-1 text-zinc-500 dark:text-zinc-400">
              Architecture Decision Records — the reasoning behind hard choices.
            </p>
          </div>
          <Link
            href="/blog"
            className="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            All ADRs →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {adrs.map((adr) => (
            <Link
              key={adr.slug}
              href={`/blog/${adr.slug}`}
              className="group rounded-xl border border-zinc-200 p-6 transition-colors hover:border-accent dark:border-zinc-800"
            >
              <div className="mb-3 flex items-center gap-2">
                <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                  {adr.number}
                </span>
                <Badge label={adr.status} variant={statusVariant[adr.status]} />
              </div>

              <h3 className="mb-3 text-sm font-semibold leading-snug text-zinc-900 group-hover:text-accent dark:text-zinc-100">
                {adr.title}
              </h3>

              <p className="mb-2 text-xs text-zinc-600 dark:text-zinc-400">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Decision: </span>
                {adr.decision}
              </p>

              <p className="text-xs text-zinc-500 dark:text-zinc-500">
                <span className="font-semibold">Trade-off: </span>
                {adr.tradeoffAccepted}
              </p>

              <div className="mt-4 flex items-center justify-between">
                <time
                  dateTime={adr.date}
                  className="text-xs text-zinc-400 dark:text-zinc-600"
                >
                  {formatDate(adr.date)}
                </time>
                <span className="text-xs text-zinc-400 dark:text-zinc-600">
                  {adr.readingTimeMinutes} min read
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
