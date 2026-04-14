import { getAllSlugs, getMDXContent } from './mdx';
import type { ProjectFrontmatter, ProjectPreview } from '@/types/project';

export async function getProjectSlugs(): Promise<string[]> {
  return getAllSlugs('projects');
}

export async function getProjectPreviews(): Promise<ProjectPreview[]> {
  const slugs = await getProjectSlugs();
  const previews = await Promise.all(
    slugs.map(async (slug) => {
      const { frontmatter, readingTimeMinutes } = await getMDXContent('projects', slug);
      const fm = frontmatter as unknown as ProjectFrontmatter;
      return {
        slug,
        title: fm.title,
        systemDescriptor: fm.systemDescriptor,
        coreChallenge: fm.coreChallenge,
        tradeoffs: fm.tradeoffs,
        outcome: fm.outcome,
        techStack: fm.techStack,
        metrics: fm.metrics,
        status: fm.status,
        readingTimeMinutes,
      } satisfies ProjectPreview & { readingTimeMinutes: number };
    })
  );
  return previews;
}
