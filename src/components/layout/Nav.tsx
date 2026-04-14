'use client';

import Link from 'next/link';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export default function Nav(): React.JSX.Element {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-surface-0/80 backdrop-blur dark:border-zinc-800">
      <nav
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100"
        >
          ~/aansari
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/projects/keycloak-identity-platform"
            className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            Case Study
          </Link>
          <Link
            href="/blog"
            className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            ADRs
          </Link>

          {mounted && (
            <button
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              className={cn(
                'rounded-md p-1.5 text-zinc-500 transition-colors',
                'hover:bg-zinc-100 hover:text-zinc-900',
                'dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
              )}
              aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {resolvedTheme === 'dark' ? '○' : '●'}
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
