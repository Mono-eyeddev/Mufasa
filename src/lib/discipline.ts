import type { Category, Collection, DisciplineContent, Media } from "@/content/content-types";

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** URL usable as an image: the image itself, or a video's poster. */
export function imageOf(media?: Media): string | undefined {
  if (!media) return undefined;
  return media.kind === "video" ? media.poster : media.src;
}

export function categoryCover(category: Category): Media | undefined {
  return category.cover ?? category.collections[0]?.cover;
}

export function findCategory(content: DisciplineContent, slug: string): Category | undefined {
  return content.categories.find((c) => same(c.slug, slug));
}

export function findCollection(category: Category, slug: string): Collection | undefined {
  return category.collections.find((c) => same(c.slug, slug));
}
