import type { MDXComponents } from 'mdx/types';
import TradeoffTable from '@/components/ui/TradeoffTable';
import ArchDiagram from '@/components/ui/ArchDiagram';
import CodeBlock from '@/components/ui/CodeBlock';
import Callout from '@/components/ui/Callout';
import MetricCard from '@/components/ui/MetricCard';

// MDX component map — these components are available inside .mdx files.
// Because MDXRenderer uses next-mdx-remote/rsc (Server Component), async
// components like CodeBlock work correctly here.
export const mdxComponents: MDXComponents = {
  // Custom components available in MDX files:
  TradeoffTable,
  ArchDiagram,
  CodeBlock,
  Callout,
  MetricCard,
  // Override default HTML elements for consistent prose styling:
  h2: ({ children }) => (
    <h2 className="scroll-mt-24 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="scroll-mt-24 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
      {children}
    </h3>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-accent underline underline-offset-4 hover:text-accent/80"
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  ),
  code: ({ children }) => (
    <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm text-violet-700 dark:bg-zinc-800 dark:text-violet-400">
      {children}
    </code>
  ),
};
