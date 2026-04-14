import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import type { ProjectPreview } from '@/types/project';

interface ProjectsGridProps {
  readonly projects: readonly ProjectPreview[];
}

export default function ProjectsGrid({ projects }: ProjectsGridProps): React.JSX.Element {
  return (
    <section className="border-b border-zinc-200 py-16 dark:border-zinc-800">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Systems I&apos;ve Owned
        </h2>
        <p className="mb-10 text-zinc-500 dark:text-zinc-400">
          Architecture case studies — decisions made, trade-offs accepted, lessons learned.
        </p>

        <div className="grid gap-6 lg:grid-cols-1">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="rounded-xl border border-zinc-200 bg-surface-1 p-8 dark:border-zinc-800"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-sm text-zinc-500 dark:text-zinc-400">
                    {project.systemDescriptor}
                  </p>
                </div>
                <Badge
                  label={project.status}
                  variant={project.status === 'production' ? 'accepted' : 'default'}
                />
              </div>

              <p className="mt-5 text-zinc-700 dark:text-zinc-300">
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  Core challenge:{' '}
                </span>
                {project.coreChallenge}
              </p>

              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  Key architectural decisions
                </p>
                <ul className="space-y-1.5">
                  {project.tradeoffs.map((t, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400"
                    >
                      <span className="mt-0.5 shrink-0 font-mono text-accent">→</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 font-semibold text-zinc-900 dark:text-zinc-100">
                {project.outcome}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 6).map((tech) => (
                    <Badge key={tech} label={tech} variant="tech" />
                  ))}
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-sm font-medium text-accent transition-colors hover:underline"
                >
                  Read the architecture case study →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
