import { getAllSlugs, getMDXContent } from './mdx';
import type { BlogFrontmatter, ADRPreview } from '@/types/blog';

export async function getBlogSlugs(): Promise<string[]> {
  return getAllSlugs('blog');
}

export async function getADRPreviews(opts?: { limit?: number }): Promise<ADRPreview[]> {
  const slugs = await getBlogSlugs();
  const previews = await Promise.all(
    slugs.map(async (slug) => {
      const { frontmatter, readingTimeMinutes } = await getMDXContent('blog', slug);
      const fm = frontmatter as unknown as BlogFrontmatter;
      return {
        slug,
        number: fm.number,
        title: fm.title,
        status: fm.status,
        decision: fm.decision,
        tradeoffAccepted: fm.tradeoffAccepted,
        readingTimeMinutes,
        date: fm.date,
      } satisfies ADRPreview;
    })
  );

  const sorted = previews.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return opts?.limit !== undefined ? sorted.slice(0, opts.limit) : sorted;
}
