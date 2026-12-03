import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      tagline: z.string(),                     // short headline for the chapter
      summary: z.string(),                     // 2–3 sentences shown in the book
      category: z.string(),                    // e.g. "Brand identity"
      role: z.string().default('Brand designer'),
      year: z.number(),
      order: z.number(),                       // chapter number
      services: z.array(z.string()),
      palette: z.array(z.string()).default([]),
      cover: image(),
    }),
});

export const collections = { projects };