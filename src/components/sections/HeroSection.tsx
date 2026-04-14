import Link from 'next/link';

export default function HeroSection(): React.JSX.Element {
  return (
    <section className="border-b border-zinc-200 py-20 dark:border-zinc-800">
      <div className="mx-auto max-w-5xl px-6">
        <p className="mb-3 font-mono text-sm text-zinc-500 dark:text-zinc-500">
           Software Specialist
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          Aslam Ansari
        </h1>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed text-zinc-600 dark:text-zinc-300">
          Building identity infrastructure that scales to 100K+ users
          <br className="hidden sm:block" />
          without becoming the team&apos;s single point of failure.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="https://github.com/ASLAM0786"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            $ open github.com/aansari
          </Link>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <Link
            href="/resume.pdf"
            className="text-sm text-zinc-400 underline underline-offset-4 transition-colors hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300"
          >
            Resume
          </Link>
        </div>
      </div>
    </section>
  );
}
