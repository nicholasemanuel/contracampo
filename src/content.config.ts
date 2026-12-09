import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const CATEGORY_NAMES = [
  'Filosofia',
  'Sociologia',
  'Política',
  'Estética',
  'Cultura',
  'Games',
] as const;

export const PUBLICATION_TYPES = ['ensaio', 'critica'] as const;
export const PUBLICATION_MEDIA = ['musica', 'games'] as const;

const publications = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/publications' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      author: z.string().optional(),
      pubDate: z.coerce.date(),
      category: z.enum(CATEGORY_NAMES),
      type: z.enum(PUBLICATION_TYPES),
      medium: z.enum(PUBLICATION_MEDIA).optional(),
      readingTime: z.number().int().positive(),
      issueNumber: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      isPlaceholder: z.boolean().default(false),
      image: z
        .object({
          src: image(),
          alt: z.string(),
          caption: z.string().optional(),
          sourceLabel: z.string().optional(),
          sourceUrl: z.string().url().optional(),
          position: z.string().optional(),
        })
        .optional(),
    }),
});

export const collections = { publications };
