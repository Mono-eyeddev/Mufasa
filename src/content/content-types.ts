/**
 * New content model (five independent disciplines).
 * Lives beside the old src/content/types.ts for now, so nothing existing breaks.
 * It gets merged into types.ts at the final cutover.
 */

import type { Discipline, MediaKind } from "./types";

export interface Media {
  kind: MediaKind;
  /** Direct external URL (Cloudinary). Never a local /work/... path. */
  src: string;
  alt: string;
  /** Video only: poster / thumbnail image URL. */
  poster?: string;
  width?: number;
  height?: number;
  /** Attached by src/lib/media.ts when a precomputed blur exists. */
  blurDataURL?: string;
  /** True for stand-in media that must be replaced with a real Cloudinary URL. */
  placeholder?: boolean;
}

export interface Collection {
  /** Lowercase, URL-safe. */
  slug: string;
  title: string;
  description?: string;
  cover: Media;
  media: Media[];
}

export interface Category {
  /** Lowercase, URL-safe. */
  slug: string;
  title: string;
  description?: string;
  cover?: Media;
  collections: Collection[];
}

export interface DisciplineContent {
  discipline: Discipline;
  title: string;
  description?: string;
  categories: Category[];
}
