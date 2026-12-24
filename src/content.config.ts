import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const schema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  cover: z.string().optional(),
  coverAlt: z.string().optional(),
});

const journal = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/journal' }), schema });
const journalZh = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/journal-zh' }), schema });
const journalRu = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/journal-ru' }), schema });

export const collections = { journal, journalZh, journalRu };
