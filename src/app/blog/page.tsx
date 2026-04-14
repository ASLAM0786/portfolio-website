import type { Metadata } from 'next';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';
import { getADRPreviews } from '@/lib/blog';
import type { ADRStatus } from '@/types/blog';

export const metadata: Metadata = {
  title: 'Architecture Decision Records',
  description:
    'The reasoning behind hard architectural choices — what was decided, why, and what trade-offs were accepted.',
};

const statusVariant: Record<ADRStatus, 'accepted' | 'superseded' | 'proposed' | 'deprecated'> = {
  ACCEPTED: 'accepted',
  SUPERSEDED: 'superseded',
  PROPOSED: 'proposed',
  DEPRECATED: 'deprecated',
};

export default async function BlogIndexPage(): Promise<React.JSX.Element> {
  const adrs = await getADRPreviews();

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <header className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Architecture Decision Records
        </h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-300">
          The reasoning behind hard choices — what was decided, why, and what trade-offs were
          accepted.
        </p>
      </header>

      <div className="space-y-4">
        {adrs.map((adr) => (
          <Link
            key={adr.slug}
            href={`/blog/${adr.slug}`}
            className="group block rounded-xl border border-zinc-200 p-6 transition-colors hover:border-accent dark:border-zinc-800"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-2">
                  <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                    {adr.number}
                  </span>
                  <Badge label={adr.status} variant={statusVariant[adr.status]} />
                </div>
                <h2 className="text-base font-semibold text-zinc-900 group-hover:text-accent dark:text-zinc-100">
                  {adr.title}
                </h2>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <span className="font-medium text-zinc-700 dark:text-zinc-300">Decision: </span>
                  {adr.decision}
                </p>
              </div>
              <div className="text-right">
                <time
                  dateTime={adr.date}
                  className="block text-xs text-zinc-400 dark:text-zinc-600"
                >
                  {formatDate(adr.date)}
                </time>
                <span className="text-xs text-zinc-400 dark:text-zinc-600">
                  {adr.readingTimeMinutes} min read
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
