import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import MetricCard from '@/components/ui/MetricCard';
import Badge from '@/components/ui/Badge';
import MDXRenderer from '@/components/mdx/MDXRenderer';
import { getMDXContent, getAllSlugs } from '@/lib/mdx';
import type { ProjectFrontmatter } from '@/types/project';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const slugs = await getAllSlugs('projects');
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { frontmatter } = await getMDXContent('projects', params.slug);
    const fm = frontmatter as unknown as ProjectFrontmatter;
    return {
      title: `${fm.title} — Case Study`,
      description: fm.systemDescriptor,
      openGraph: { title: fm.title, description: fm.systemDescriptor },
    };
  } catch {
    return { title: 'Case Study' };
  }
}

export default async function ProjectCaseStudyPage({ params }: Props): Promise<React.JSX.Element> {
  let data;
  try {
    data = await getMDXContent('projects', params.slug);
  } catch {
    notFound();
  }

  const fm = data.frontmatter as unknown as ProjectFrontmatter;

  return (
    <article className="mx-auto max-w-4xl px-6 py-16">
      <header className="mb-12">
        <div className="mb-3 flex items-center gap-3">
          <Badge
            label={fm.status}
            variant={fm.status === 'production' ? 'accepted' : 'default'}
          />
          <span className="font-mono text-sm text-zinc-500 dark:text-zinc-400">{fm.period}</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
          {fm.title}
        </h1>
        <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-300">{fm.systemDescriptor}</p>

        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          <span className="font-semibold">Role:</span> {fm.role}
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {fm.metrics.map((m) => (
            <MetricCard key={m.label} value={m.value} label={m.label} size="md" />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {fm.techStack.map((tech) => (
            <Badge key={tech} label={tech} variant="tech" />
          ))}
        </div>
      </header>

      <MDXRenderer source={data.content} />
    </article>
  );
}
