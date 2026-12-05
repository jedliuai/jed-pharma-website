import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const topics = ["commercial", "registration", "logistics", "markets", "tools"] as const;

const notes = defineCollection({
  // 文件名以 _ 开头的不会发布（比如 _template.md）
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string().min(4).max(110),
    description: z.string().min(20).max(200),
    summary: z.string().min(20),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    topic: z.enum(topics),
    tags: z.array(z.string()).default([]),
    sources: z.array(z.object({ title: z.string(), url: z.url(), note: z.string().optional() })).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draft: z.boolean().default(false)
  })
});

export const collections = { notes };
