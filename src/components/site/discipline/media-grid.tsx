import type { Media } from "@/content/content-types";
import { MediaView } from "./media-view";

export function MediaGrid({ media }: { media: Media[] }) {
  return (
    <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
      {media.map((item, i) => {
        const ratio =
          item.width && item.height ? `${item.width} / ${item.height}` : item.kind === "video" ? "16 / 9" : "4 / 5";
        return (
          <li key={`${item.src}-${i}`} className="break-inside-avoid">
            <div
              className="relative w-full overflow-hidden border border-paper/10 bg-paper/5"
              style={{ aspectRatio: ratio }}
            >
              <MediaView
                media={item}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                priority={i < 2}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
