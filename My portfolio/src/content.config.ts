import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      summary: z.string().max(160),
      role: z.enum(['Built', 'Contributed']),
      roleNote: z.string().optional(),
      client: z.string().optional(),
      year: z.string(),
      kind: z.string(),
      stack: z.array(z.string()).min(1),
      featured: z.boolean().default(false),
      order: z.number(),
      status: z.enum(['live', 'coming-soon']).default('live'),
      privateRepo: z.boolean().default(false),
      island: z.boolean().default(false),
      frame: z.enum(['phone', 'browser', 'poster']),
      icon: image().optional(),
      accent: z.string().default('#E2552B'),
      links: z
        .object({
          playStore: z.url().optional(),
          appStore: z.url().optional(),
          live: z.url().optional(),
          github: z.url().optional(),
        })
        .default({}),
      screenshots: z
        .array(z.object({ src: image(), alt: z.string() }))
        .default([]),
    }),
});

export const collections = { projects };
