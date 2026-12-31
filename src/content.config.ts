import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Resource Center articles: add a Markdown file to src/content/resources/.
 * The filename becomes the URL: /blog/<filename>.
 */
const resources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(['Costs', 'Concrete', 'Drainage & Grading', 'Excavation', 'Driveways', 'Planning']),
    /** related service slugs (src/config/services.ts) */
    services: z.array(z.string()).default([]),
    /** photo id from src/config/photos.ts */
    hero: z.string(),
    estimator: z.object({ href: z.string(), label: z.string() }).optional(),
  }),
});

export const collections = { resources };
