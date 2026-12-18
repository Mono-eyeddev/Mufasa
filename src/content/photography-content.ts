import type { Category, Collection, DisciplineContent, Media } from "./content-types";
import { photographyCategories, type PhotographyImage } from "./photography";

/**
 * Converts the existing photography data to the shared shape.
 * The original file is untouched, so the current homepage keeps working.
 *  - slugs are lowercased
 *  - duplicated slashes in URLs are collapsed (the "https://" is kept)
 *  - every image, title and alt text is carried over as-is
 */

const cleanUrl = (src: string) => src.replace(/([^:])\/{2,}/g, "$1/");

const toSlug = (slug: string) => slug.trim().toLowerCase();

const toMedia = (image: PhotographyImage): Media => ({
  kind: "image",
  src: cleanUrl(image.src),
  alt: image.alt,
});

const categories: Category[] = photographyCategories.map((category) => ({
  slug: toSlug(category.slug),
  title: category.title,
  cover: category.cover ? toMedia(category.cover) : undefined,
  collections: category.collections.map(
    (collection): Collection => ({
      slug: toSlug(collection.slug),
      title: collection.title,
      cover: toMedia(collection.cover),
      media: collection.images.map(toMedia),
    })
  ),
}));

export const photography: DisciplineContent = {
  discipline: "photography",
  title: "Photography",
  categories,
};