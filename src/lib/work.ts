import { getCollection, type CollectionEntry } from "astro:content";

export type Work = CollectionEntry<"work">;

// All published projects (drafts left out), newest first.
export async function getWork(): Promise<Work[]> {
  const items = await getCollection("work", ({ data }) => !data.draft);
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// The filename becomes the web address: night-market.md → /work/night-market
export const workUrl = (w: Work) => `/work/${w.id}`;

// UTC so a date like 2025-01-01 never slips back into 2024 on some computers.
export const workYear = (w: Work) => w.data.date.getUTCFullYear();
