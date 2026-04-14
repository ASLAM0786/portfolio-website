import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import MDXRenderer from '@/components/mdx/MDXRenderer';
import { getMDXContent, getAllSlugs } from '@/lib/mdx';
import { formatDate } from '@/lib/utils';
import type { BlogFrontmatter, ADRStatus } from '@/types/blog';

interface Props {
  params: { slug: string };
}

const statusVariant: Record<ADRStatus, 'accepted' | 'superseded' | 'proposed' | 'deprecated'> = {
  ACCEPTED: 'accepted',
  SUPERSEDED: 'superseded',
  PROPOSED: 'proposed',
  DEPRECATED: 'deprecated',
};

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const slugs = await getAllSlugs('blog');
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { frontmatter } = await getMDXContent('blog', params.slug);
    const fm = frontmatter as unknown as BlogFrontmatter;
    return {
      title: fm.title,
      description: fm.context,
    };
  } catch {
    return { title: 'Architecture Decision Record' };
  }
}

export default async function ADRPage({ params }: Props): Promise<React.JSX.Element> {
  let data;
  try {
    data = await getMDXContent('blog', params.slug);
  } catch {
    notFound();
  }

  const fm = data.frontmatter as unknown as BlogFrontmatter;

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300"
      >
        ← All ADRs
      </Link>

      <header className="mb-12">
        <div className="mb-3 flex items-center gap-3">
          <span className="font-mono text-sm text-zinc-500 dark:text-zinc-400">{fm.number}</span>
          <Badge label={fm.status} variant={statusVariant[fm.status]} />
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {fm.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
          <time dateTime={fm.date}>{formatDate(fm.date)}</time>
          <span>·</span>
          <span>{data.readingTimeMinutes} min read</span>
          <span>·</span>
          <span>{fm.deciders}</span>
        </div>
      </header>

      <MDXRenderer source={data.content} />
    </article>
  );
}
