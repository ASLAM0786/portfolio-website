import { cn } from '@/lib/utils';

type BadgeVariant = 'default' | 'accepted' | 'superseded' | 'proposed' | 'deprecated' | 'tech';

interface BadgeProps {
  readonly label: string;
  readonly variant?: BadgeVariant;
  readonly className?: string;
}

const variantMap: Record<BadgeVariant, string> = {
  default: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
  accepted: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
  superseded: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
  proposed: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  deprecated: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  tech: 'bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-400',
};

export default function Badge({
  label,
  variant = 'default',
  className,
}: BadgeProps): React.JSX.Element {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide',
        variantMap[variant],
        className
      )}
    >
      {label}
    </span>
  );
}
