import { cn } from '@/lib/utils';

type ChoiceStatus = 'chosen' | 'rejected' | 'considered';

export interface TradeoffOption {
  readonly option: string;
  readonly pros: readonly string[];
  readonly cons: readonly string[];
  readonly status: ChoiceStatus;
  readonly rationale: string;
}

interface TradeoffTableProps {
  readonly title: string;
  readonly context?: string;
  readonly options: readonly TradeoffOption[];
  readonly className?: string;
}

const statusConfig: Record<
  ChoiceStatus,
  { label: string; rowClass: string; badgeClass: string }
> = {
  chosen: {
    label: 'Chosen',
    rowClass: 'border-l-2 border-l-accent bg-violet-50/50 dark:bg-violet-950/20',
    badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
  },
  rejected: {
    label: 'Rejected',
    rowClass: 'opacity-75',
    badgeClass: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  },
  considered: {
    label: 'Considered',
    rowClass: '',
    badgeClass: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
  },
};

export default function TradeoffTable({
  title,
  context,
  options,
  className,
}: TradeoffTableProps): React.JSX.Element {
  return (
    <figure className={cn('my-8 not-prose', className)}>
      <figcaption className="mb-3">
        <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">{title}</h4>
        {context !== undefined && context !== '' && (
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{context}</p>
        )}
      </figcaption>

      <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
              <th className="px-4 py-3 text-left font-semibold text-zinc-700 dark:text-zinc-300">
                Option
              </th>
              <th className="px-4 py-3 text-left font-semibold text-zinc-700 dark:text-zinc-300">
                Pros
              </th>
              <th className="px-4 py-3 text-left font-semibold text-zinc-700 dark:text-zinc-300">
                Cons
              </th>
              <th className="px-4 py-3 text-left font-semibold text-zinc-700 dark:text-zinc-300">
                Decision rationale
              </th>
            </tr>
          </thead>
          <tbody>
            {options.map((opt, i) => {
              const config = statusConfig[opt.status];
              return (
                <tr
                  key={i}
                  className={cn(
                    'border-b border-zinc-100 last:border-0 dark:border-zinc-800/50',
                    config.rowClass
                  )}
                >
                  <td className="px-4 py-3 align-top">
                    <div className="flex flex-col gap-1.5">
                      <span className="font-medium text-zinc-900 dark:text-zinc-100">
                        {opt.option}
                      </span>
                      <span
                        className={cn(
                          'inline-flex w-fit items-center rounded-full px-2 py-0.5 text-xs font-semibold uppercase tracking-wide',
                          config.badgeClass
                        )}
                      >
                        {config.label}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <ul className="space-y-1">
                      {opt.pros.map((pro, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-1.5 text-zinc-600 dark:text-zinc-400"
                        >
                          <span className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400">
                            +
                          </span>
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <ul className="space-y-1">
                      {opt.cons.map((con, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-1.5 text-zinc-600 dark:text-zinc-400"
                        >
                          <span className="mt-0.5 shrink-0 text-red-500 dark:text-red-400">−</span>
                          {con}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="px-4 py-3 align-top text-zinc-700 dark:text-zinc-300">
                    {opt.rationale}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
