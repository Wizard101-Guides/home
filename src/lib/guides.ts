import { getCollection, type CollectionEntry } from 'astro:content';
import { href } from './site';

export type Guide = CollectionEntry<'guides'>;

export type CategorySummary = {
  name: string;
  count: number;
};

export async function getSortedGuides(): Promise<Guide[]> {
  const guides = await getCollection('guides');

  return [...guides].sort((a, b) => {
    const dateOrder = b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf();
    return dateOrder !== 0 ? dateOrder : a.data.title.localeCompare(b.data.title);
  });
}

export function getCategories(guides: Guide[]): CategorySummary[] {
  const counts = new Map<string, number>();

  for (const guide of guides) {
    counts.set(guide.data.category, (counts.get(guide.data.category) ?? 0) + 1);
  }

  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function readingTime(body: string | undefined): number {
  const words = body?.trim().split(/\s+/).filter(Boolean).length ?? 0;
  return Math.max(1, Math.ceil(words / 200));
}

export function guideHref(guide: Guide): string {
  return href(`/guides/${guide.id}/`);
}

export function guideSearchText(guide: Guide): string {
  return [
    guide.data.title,
    guide.data.summary,
    guide.data.author,
    guide.data.category,
    ...guide.data.tags,
  ]
    .join(' ')
    .toLowerCase();
}
