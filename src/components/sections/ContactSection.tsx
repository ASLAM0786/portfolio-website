export default function ContactSection(): React.JSX.Element {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-2 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Open to Staff / Tech Lead roles in platform and identity engineering.
        </h2>
        <div className="mt-4 flex flex-wrap items-center gap-6">
          <a
            href="mailto:aansari@example.com"
            className="font-mono text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            aansari@example.com
          </a>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <a
            href="https://linkedin.com/in/aansari"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            linkedin.com/in/aansari
          </a>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <a
            href="https://github.com/aansari"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            github.com/aansari
          </a>
        </div>
      </div>
    </section>
  );
}
