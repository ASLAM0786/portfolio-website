export default function Footer(): React.JSX.Element {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-5xl px-6 py-8">
        <p className="font-mono text-xs text-zinc-500 dark:text-zinc-500">
          Built with Next.js 14 · Deployed on Vercel · Static generation — no server
        </p>
      </div>
    </footer>
  );
}
