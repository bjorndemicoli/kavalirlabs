import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SITE_NAME } from './data/site';

const text = z.string().trim().min(1);

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: text,
    seoTitle: text,
    description: text,
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    excerpt: text,
    publishedAt: z.iso.date(),
    updatedAt: z.iso.date().optional(),
    category: text,
    tags: z.array(text).min(1),
    author: z.literal(SITE_NAME),
    coverImage: image().optional(),
    coverAlt: text.optional(),
    draft: z.boolean().default(false),
    consultation: z.boolean().default(false),
    footerNote: text.optional(),
  }).refine(({ publishedAt, updatedAt }) => !updatedAt || updatedAt >= publishedAt, {
    path: ['updatedAt'],
    message: 'The update date must be on or after the publication date.',
  }),
});

export const collections = { blog };
