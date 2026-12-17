import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string().min(3).max(100),
    summary: z.string().min(20).max(240),
    author: z.string().min(1).max(80),
    category: z.string().min(2).max(40),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    tags: z.array(z.string().min(1).max(30)).max(8).default([]),
  }),
});

export const collections = { guides };
