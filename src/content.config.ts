import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    path: z.string().startsWith("/"),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    description: z.string().optional(),
    // Optional overrides for <title> and meta description when the visible
    // title or description is too long or short for search results.
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    photo: z.string().optional(),
    ogImage: z.string().startsWith("/").optional(),
    // Paths of related posts shown after the article, e.g. "/automated-code-review/".
    readNext: z.array(z.string().startsWith("/")).max(3).optional(),
  }),
})

export const collections = { blog }
