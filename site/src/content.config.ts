import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const text = z.string().trim().min(1), path = z.string().regex(/^(\/|https:)/);
const generateId = ({ entry }: { entry: string }) => entry.split('/')[0];
const page = z.object({ heading: text, title: text, description: text, meta: z.array(z.string()).optional(), image: path.optional(), published: z.string().optional(), updated: z.string().optional(), robots: z.string().optional() });
export const collections = {
  problems: defineCollection({
    loader: glob({ pattern: '*/index.md', base: './src/content/problems', generateId }),
    // The build stops if any of these is missing or has the wrong shape.
    schema: z.object({
      number: z.number().int().positive(), name: text, title: text, description: text.min(40),
      level: z.enum(['easy', 'medium', 'hard']), topics: z.array(text).min(1), sourceTopics: z.array(text).min(1),
      companies: z.array(text).optional(), contest: text.optional(), acceptance: text.optional(),
      leetcode: z.url(), published: z.iso.date(), updated: z.iso.date(), image: path, imageAlt: z.string().optional(),
      quick: z.object({ ask: text, answer: text, insight: text.optional() }),
      recommended: z.number().int().positive(),
      approaches: z.array(z.object({ heading: text, name: text, note: text.optional(), time: z.string(), space: z.string() })).min(1),
      player: z.enum(['table', 'grid']).optional(), infolinks: z.boolean().optional(),
    }).refine((d) => d.approaches[d.recommended - 1]?.time && d.approaches[d.recommended - 1]?.space, { message: 'The recommended approach needs a time and a space complexity' }),
  }),
  // Explained topics. Order on the page: quick answer, picture, explanation, animation with code, the rest, questions.
  articles: defineCollection({ loader: glob({ pattern: '*/index.md', base: './src/content/articles', generateId }), schema: z.object({
    heading: text, title: text.max(75), description: text.min(70).max(165), group: z.enum(['Graphs and networks', 'Operating systems', 'Machine learning', 'AI and language', 'Security', 'Databases', 'Coding basics']),
    keywords: z.array(text).min(3).max(8), about: text, published: z.iso.date(), updated: z.iso.date(),
    quick: z.object({ what: text, how: text, idea: text }), facts: z.array(z.tuple([text, text])).min(1).max(3), lesson: text,
    faq: z.array(z.object({ q: text, a: text })).min(3), related: z.array(text).min(2), practice: z.array(z.number()).optional(), sources: z.array(z.tuple([text, z.url()])).min(1),
  }) }),
  guides: defineCollection({ loader: glob({ pattern: '*/index.md', base: './src/content/guides', generateId }), schema: page }),
  info: defineCollection({ loader: glob({ pattern: '*/index.md', base: './src/content/info', generateId }), schema: page }),
};
