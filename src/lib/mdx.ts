import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

const CONTENT_ROOT = path.join(process.cwd(), 'content');

export interface MDXContent {
  readonly frontmatter: Record<string, unknown>;
  readonly content: string;
  readonly readingTimeMinutes: number;
}

export async function getMDXContent(
  category: 'projects' | 'blog',
  slug: string
): Promise<MDXContent> {
  const filePath = path.join(CONTENT_ROOT, category, `${slug}.mdx`);
  const raw = await fs.readFile(filePath, 'utf-8');
  const { data, content } = matter(raw);
  const { minutes } = readingTime(content);
  return { frontmatter: data, content, readingTimeMinutes: Math.ceil(minutes) };
}

export async function getAllSlugs(category: 'projects' | 'blog'): Promise<string[]> {
  const dir = path.join(CONTENT_ROOT, category);
  const files = await fs.readdir(dir);
  return files
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''));
}
