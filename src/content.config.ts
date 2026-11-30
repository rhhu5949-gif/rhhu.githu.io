// ─────────────────────────────────────────────────────────────
//  THE CONTENT RULES
//  Every project is one markdown file in src/content/work/.
//  This file lists what each project is allowed (or required) to have.
//  If a project is missing something required — or has a typo in a
//  field name — the build stops and tells you exactly what's wrong,
//  instead of quietly publishing a broken page.
// ─────────────────────────────────────────────────────────────
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const link = z.object({
  label: z.string(), // the words on the link, e.g. "Watch the film"
  url: z.string().url(), // must be a full address starting with https://
});

// ── Projects ─────────────────────────────────────────────────
// Every .md file in src/content/work/ becomes a project page.
// (README.md has the prompt that writes a new one for you.)
const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(), // one sentence — shown on the project card
      category: z.string().optional(), // e.g. "Photography", "Short film", "Installation"
      date: z.coerce.date(), // 2025-03-14 — newest projects appear first
      role: z.string().optional(), // e.g. "Director, editor"

      cover: image(), // the main picture (cards, top of the page, share cards)
      coverAlt: z.string(), // describe the picture in a sentence, for screen readers

      video: z.string().url().optional(), // a Vimeo or YouTube *embed* address (see docs)

      gallery: z
        .array(
          z.object({
            image: image(),
            alt: z.string(), // required: describe what's in the picture
            caption: z.string().optional(),
          }),
        )
        .default([]),

      links: z.array(link).default([]),

      draft: z.boolean().default(false), // true = hidden everywhere, still saved
    })
    .strict(), // a misspelled field name is an error, not silently ignored
});

// ── Plain pages written in markdown (currently just About) ───
const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      portrait: image().optional(),
      portraitAlt: z.string().optional(),
    })
    .strict(),
});

export const collections = { work, pages };
