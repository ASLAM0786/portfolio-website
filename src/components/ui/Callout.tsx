import { cn } from '@/lib/utils';

type CalloutVariant = 'note' | 'warning' | 'danger' | 'decision' | 'lesson';

interface CalloutProps {
  readonly variant: CalloutVariant;
  readonly title?: string;
  readonly children: React.ReactNode;
}

const variantMap: Record<
  CalloutVariant,
  { container: string; icon: string; defaultTitle: string }
> = {
  note: {
    container: 'border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950/30',
    icon: 'ℹ',
    defaultTitle: 'Note',
  },
  warning: {
    container: 'border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30',
    icon: '⚠',
    defaultTitle: 'Warning',
  },
  danger: {
    container: 'border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30',
    icon: '✕',
    defaultTitle: 'Danger',
  },
  decision: {
    container: 'border-violet-200 bg-violet-50 dark:border-violet-900 dark:bg-violet-950/30',
    icon: '⬡',
    defaultTitle: 'Architectural Decision',
  },
  lesson: {
    container: 'border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30',
    icon: '◎',
    defaultTitle: 'Lesson Learned',
  },
};

export default function Callout({
  variant,
  title,
  children,
}: CalloutProps): React.JSX.Element {
  const { container, icon, defaultTitle } = variantMap[variant];
  const displayTitle = title ?? defaultTitle;

  return (
    <aside
      className={cn(
        'my-6 rounded-lg border-l-4 p-4',
        container
      )}
      role="note"
      aria-label={displayTitle}
    >
      <p className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <span aria-hidden="true">{icon}</span>
        {displayTitle}
      </p>
      <div className="text-sm text-zinc-700 dark:text-zinc-300">{children}</div>
    </aside>
  );
}
