import { getCollection, type CollectionEntry } from 'astro:content';

export type Publication = CollectionEntry<'publications'>;
export type PublicationType = Publication['data']['type'];
export type PublicationMedium = NonNullable<Publication['data']['medium']>;
export type CategoryName = Publication['data']['category'];

export interface CategoryMeta {
  name: CategoryName;
  slug: string;
  index: string;
}

export const CATEGORIES: readonly CategoryMeta[] = [
  { name: 'Filosofia', slug: 'filosofia', index: '01' },
  { name: 'Sociologia', slug: 'sociologia', index: '02' },
  { name: 'Política', slug: 'politica', index: '03' },
  { name: 'Estética', slug: 'estetica', index: '04' },
  { name: 'Cultura', slug: 'cultura', index: '05' },
  { name: 'Games', slug: 'games', index: '06' },
] as const;

const MONTH_ABBR_PT = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
] as const;

export async function getPublishedPublications(): Promise<Publication[]> {
  const entries = await getCollection('publications', ({ data }) => {
    return import.meta.env.PROD ? !data.draft : true;
  });

  return entries.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

export async function getHomepagePublications(): Promise<{
  featured: Publication | undefined;
  latest: Publication[];
  all: Publication[];
}> {
  const all = await getPublishedPublications();
  const featured = all.find((item) => item.data.featured) ?? all[0];
  const latest = all
    .filter((item) => item.id !== featured?.id)
    .slice(0, 4);

  return { featured, latest, all };
}

export function getCategorySlug(name: CategoryName): string {
  const found = CATEGORIES.find((c) => c.name === name);
  return found ? found.slug : name.toLowerCase();
}

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getTypeLabel(type: PublicationType): string {
  return type === 'ensaio' ? 'Ensaio' : 'Crítica';
}

export function getMediumLabel(medium?: PublicationMedium): string | undefined {
  if (!medium) return undefined;
  return medium === 'games' ? 'Games' : 'Música';
}

export function matchesCategory(publication: Publication, category: CategoryName): boolean {
  if (publication.data.category === category) return true;
  if (category === 'Games' && publication.data.medium === 'games') return true;
  return false;
}

export function getCategoryCounts(
  publications: Publication[],
): Partial<Record<CategoryName, number>> {
  const counts: Partial<Record<CategoryName, number>> = {};
  for (const cat of CATEGORIES) {
    counts[cat.name] = publications.filter((item) => matchesCategory(item, cat.name)).length;
  }
  return counts;
}

export function formatPublicationDate(date: Date): string {
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = MONTH_ABBR_PT[date.getUTCMonth()];
  const year = date.getUTCFullYear();
  return `${day} ${month} ${year}`;
}

export function formatISODate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function formatReadingTime(minutes: number): string {
  return `${minutes} min`;
}

export function getPublicationUrl(publication: Publication): string {
  return `/publicacoes/${publication.id}`;
}
