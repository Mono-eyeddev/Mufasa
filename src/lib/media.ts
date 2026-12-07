import blurManifest from "@/content/blur.json";

const blurs = blurManifest as Partial<Record<string, string>>;

interface MediaInput {
  src: string;
  alt: string;
  width: number;
  height: number;
  kind?: "image" | "video";
  poster?: string;
}

/**
 * Look up a precomputed blur placeholder.
 * Tries the exact src first (external URLs), then the legacy local-path key
 * (leading slash removed). Returns undefined when there is none; a missing
 * entry never breaks rendering and no blur value is ever invented.
 */
export function blurFor(src: string): string | undefined {
  return blurs[src] ?? blurs[src.replace(/^\//, "")];
}

/**
 * Legacy builder (used by the old media pool and projects).
 * Behaviour is unchanged; remove together with those files at cleanup.
 */
export function m(input: MediaInput) {
  const kind = input.kind ?? "image";
  return {
    ...input,
    kind,
    blurDataURL: blurFor(input.src),
  };
}

/**
 * For the new discipline content: attach a blur placeholder if one exists,
 * otherwise return the media untouched.
 */
export function withBlur<T extends { src: string; blurDataURL?: string }>(media: T): T {
  if (media.blurDataURL) return media;
  const blur = blurFor(media.src);
  return blur ? { ...media, blurDataURL: blur } : media;
}
