import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().max(65),
    description: z.string().min(110).max(165),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    readingMinutes: z.number(),
    topic: z.string(),
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});


export const collections = { guides };
