import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The forms save an empty box as "" or null. Treat both as "not filled in".
const optional = z.string().nullish().transform((v) => v || undefined);
const list = <T extends z.ZodTypeAny>(item: T) => z.array(item).nullish().transform((v) => v ?? []);
const link = z.object({ label: z.string(), url: z.string() });

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().nullish().transform((v) => v ?? 50),
    year: z.coerce.string(),
    color: z.enum(['pink', 'teal', 'yellow', 'violet', 'blue', 'orange']).default('violet'),
    hidden: z.boolean().nullish().transform((v) => v ?? false),
    areas: list(z.string()),
    context: optional,
    team: optional,
    role: optional,
    image: optional,
    imageAlt: optional,
    imageCaption: optional,
    video: optional,
    videoCaption: optional,
    course: optional,
    tools: list(z.string()),
    videos: list(z.object({ title: z.string(), url: z.string() })),
    numbers: list(z.object({ label: z.string(), value: z.coerce.string() })),
    links: list(link),
    gallery: list(z.object({ image: z.string(), caption: z.string() })),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    venue: z.string(),
    date: z.coerce.date(),
    status: z.enum(['Published', 'Presented', 'Accepted', 'Conditionally accepted', 'Under review']),
    note: optional,
    link: optional,
    project: optional,
    part: optional,
    topics: list(z.string()),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/news' }),
  schema: z.object({ title: z.string(), date: z.coerce.date(), link: optional }),
});

export const collections = { projects, publications, news };
