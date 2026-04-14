import MetricCard from '@/components/ui/MetricCard';

interface SystemSignal {
  readonly value: string;
  readonly label: string;
  readonly sublabel: string;
  readonly href?: string;
}

interface SystemSignalsBarProps {
  readonly signals: readonly SystemSignal[];
}

const SIGNALS: readonly SystemSignal[] = [
  {
    value: '100K+',
    label: 'Monthly Active Users',
    sublabel: 'Keycloak federated identity',
    href: '/projects/keycloak-identity-platform',
  },
  {
    value: 'p99 < 50ms',
    label: 'Token Issuance',
    sublabel: 'Redis Sentinel session store',
    href: '/projects/keycloak-identity-platform',
  },
  {
    value: '99.9%',
    label: 'Uptime SLA',
    sublabel: '18 months production',
  },
  {
    value: '2,000 req/s',
    label: 'Peak Auth Load',
    sublabel: 'Active-active cluster',
  },
  {
    value: '8+',
    label: 'Isolated Realms',
    sublabel: 'Zero cross-tenant incidents',
    href: '/projects/keycloak-identity-platform',
  },
];

export default function SystemSignalsBar({
  signals = SIGNALS,
}: Partial<SystemSignalsBarProps>): React.JSX.Element {
  return (
    <section
      className="border-b border-zinc-200 bg-surface-1 py-10 dark:border-zinc-800"
      aria-label="System impact metrics"
    >
      <div className="mx-auto max-w-5xl px-6">
        <p className="mb-6 font-mono text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-600">
          Production systems — Keycloak Identity Platform
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {signals.map((signal) => (
            <MetricCard
              key={signal.label}
              value={signal.value}
              label={signal.label}
              sublabel={signal.sublabel}
              size="sm"
              {...(signal.href !== undefined ? { href: signal.href } : {})}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
