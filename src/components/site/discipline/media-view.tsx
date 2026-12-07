import Image from "next/image";
import type { Media } from "@/content/content-types";
import { withBlur } from "@/lib/media";
import { imageOf } from "@/lib/discipline";

function PlaceholderTag() {
  return (
    <span className="mono-label absolute left-3 top-3 z-10 rounded-[20px] border border-signal bg-ink/80 px-2.5 py-1 text-[9px] text-signal">
      Placeholder
    </span>
  );
}

/** Fills its (relative, sized) parent. Renders an image, or a video with an optional poster. */
export function MediaView({ media, sizes, priority = false }: { media: Media; sizes: string; priority?: boolean }) {
  if (media.kind === "video") {
    return (
      <>
        {media.placeholder && <PlaceholderTag />}
        <video
          controls
          playsInline
          preload="metadata"
          poster={media.poster}
          aria-label={media.alt}
          className="absolute inset-0 h-full w-full bg-ink object-contain"
        >
          <source src={media.src} />
        </video>
      </>
    );
  }

  const m = withBlur(media);
  return (
    <>
      {media.placeholder && <PlaceholderTag />}
      <Image
        src={m.src}
        alt={m.alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder={m.blurDataURL ? "blur" : "empty"}
        blurDataURL={m.blurDataURL}
        className="object-cover"
      />
    </>
  );
}

/** Cover image for cards. Renders nothing when there is no usable image URL (no broken <img>). */
export function CoverImage({ media, sizes }: { media?: Media; sizes: string }) {
  const src = imageOf(media);
  if (!media || !src) return null;
  const m = withBlur(media);
  return (
    <>
      {media.placeholder && <PlaceholderTag />}
      <Image
        src={src}
        alt={media.alt}
        fill
        sizes={sizes}
        placeholder={m.blurDataURL ? "blur" : "empty"}
        blurDataURL={m.blurDataURL}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </>
  );
}
