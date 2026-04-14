import Link from 'next/link';
import { cn } from '@/lib/utils';

interface MetricCardProps {
  readonly value: string;
  readonly label: string;
  readonly sublabel?: string;
  readonly href?: string;
  readonly size?: 'sm' | 'md' | 'lg';
  readonly className?: string;
}

const sizeMap = {
  sm: {
    value: 'text-2xl font-bold font-mono',
    label: 'text-xs',
    sublabel: 'text-xs',
    padding: 'px-4 py-3',
  },
  md: {
    value: 'text-3xl font-bold font-mono',
    label: 'text-sm',
    sublabel: 'text-xs',
    padding: 'px-5 py-4',
  },
  lg: {
    value: 'text-4xl font-bold font-mono',
    label: 'text-base',
    sublabel: 'text-sm',
    padding: 'px-6 py-5',
  },
} as const;

export default function MetricCard({
  value,
  label,
  sublabel,
  href,
  size = 'md',
  className,
}: MetricCardProps): React.JSX.Element {
  const styles = sizeMap[size];

  const content = (
    <div
      className={cn(
        'rounded-lg border border-zinc-200 bg-surface-1 dark:border-zinc-800',
        styles.padding,
        href && 'transition-colors hover:border-accent hover:bg-surface-2',
        className
      )}
    >
      <p className={cn(styles.value, 'text-zinc-900 dark:text-zinc-50')}>{value}</p>
      <p className={cn(styles.label, 'mt-1 font-medium text-zinc-700 dark:text-zinc-300')}>
        {label}
      </p>
      {sublabel !== undefined && sublabel !== '' && (
        <p className={cn(styles.sublabel, 'mt-0.5 text-zinc-500 dark:text-zinc-500')}>
          {sublabel}
        </p>
      )}
    </div>
  );

  if (href !== undefined && href !== '') {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
