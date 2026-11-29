import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Every collection below is edited through the CMS at /admin (see public/admin/config.yml).
// Keep field names in sync with that file.

const link = z.object({ label: z.string(), url: z.string() });

// An image can be a file in the repo (optimized at build time) or an external URL.
const imageOrUrl = (image: () => z.ZodTypeAny) => z.union([z.string().url(), image()]);

const posts = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/posts', generateId: ({ entry }) => entry.replace(/\/index\.md$/, '') }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      description: z.string().optional(),
      authors: z.array(z.string()).default(['Emerson Del Ponte']),
      lang: z.enum(['pt', 'en']).default('en'),
      tags: z.array(z.string()).default([]),
      image: image().optional(),
      aiDeclaration: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      intro: z.string().optional(),
      photo: image().optional(),
      photoAlt: z.string().optional(),
      portrait: image().optional(),
      portraitText: z.string().optional(),
      links: z.array(link).default([]),
    }),
});

const apps = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/apps' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      url: z.string().url(),
      image: imageOrUrl(image),
      tags: z.array(z.string()).default([]),
      order: z.number().default(100),
    }),
});

const books = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/books' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.number().optional(),
      role: z.string().optional(),
      url: z.string().url(),
      cover: imageOrUrl(image),
      links: z.array(link).default([]),
      order: z.number().default(100),
    }),
});

const settings = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/settings' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      shortName: z.string(),
      role: z.string(),
      institution: z.string(),
      tagline: z.string(),
      email: z.string(),
      socials: z.array(z.object({ label: z.string(), url: z.string(), icon: z.string() })),
      heroImages: z.array(image()).min(1),
      stats: z.array(z.object({ value: z.number(), suffix: z.string().default(''), label: z.string() })).default([]),
      focus: z.array(z.string()).default([]),
    }),
});

const people = defineCollection({
  loader: file('./src/content/people.yaml'),
  schema: z.object({
    title: z.string(),
    note: z.string().optional(),
    former: z.boolean().default(false),
    order: z.number().default(100),
    members: z.array(
      z.object({
        name: z.string(),
        url: z.string().optional(),
        degree: z.string().optional(),
        note: z.string().optional(),
      }),
    ),
  }),
});

export const collections = { posts, pages, apps, books, settings, people };
