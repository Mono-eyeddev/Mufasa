
"use client";

import Image from "next/image";
import { useState } from "react";
import type { PointerEvent } from "react";
import type { Media } from "@/content/types";
import { Reveal } from "./reveal";
import { CropMarks } from "./crop-marks";
import { AnimatedHeading } from "@/components/site/animated-heading";

interface ServiceThumb {
  media: Media;
  alt: string;
}

export interface ServiceRow {
  index: string;
  title: string;
  line: string;
  thumbs: ServiceThumb[];
}

function CameraIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

const styles = `
  .film-panel {
    background:
      radial-gradient(ellipse at 85% 50%, rgba(253,128,46,0.16), transparent 55%),
      repeating-linear-gradient(0deg, rgba(236,231,220,0.035) 0 1px, transparent 1px 4px),
      #111;
    animation: film-in 0.45s ease-out;
  }

  /* sprocket holes along the top and bottom, like a film strip */
  .film-panel::before,
  .film-panel::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    height: 8px;
    background: repeating-linear-gradient(
      90deg,
      rgba(236,231,220,0.22) 0 12px,
      transparent 12px 24px
    );
  }

  .film-panel::before { top: 8px; }
  .film-panel::after { bottom: 8px; }

  /* film grain */
  .film-grain {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  @keyframes film-in {
    from { opacity: 0; transform: translateY(-8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (prefers-reduced-motion: reduce) {
    .film-panel { animation: none; }
  }
`;

/**
 * Services — numbered rows, expanding on hover/tap
 * to reveal a factual description and up to three thumbnails.
 */
export function Services({ rows }: { rows: ServiceRow[] }) {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="band-ink border-t border-paper/10 px-gutter pt-10 pb-14 text-paper md:pt-14 md:pb-20"
    >
      <style>{styles}</style>

      <Reveal>
        <p className="mono-label text-paper/50">( Services )</p>

        <h2
          id="services-heading"
          className="font-display mt-3 text-5xl leading-[0.98] md:text-6xl lg:text-7xl"
        >
          What I{" "}
          <AnimatedHeading as="span" className="inline-flex">
            do
          </AnimatedHeading>
          <span className="text-signal neon-text">.</span>
        </h2>
      </Reveal>

      <div className="mt-8 md:mt-10">
        {rows.map((s) => {
          const open = openIndex === s.index;

          return (
            <div
              key={s.index}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") setOpenIndex(null);
              }}
              className="border-t border-paper/15 last:border-b"
            >
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`service-panel-${s.index}`}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setOpenIndex(s.index);
                }}
                onClick={(e) => {
                  const mouse =
                    (e.nativeEvent as PointerEvent).pointerType === "mouse";

                  setOpenIndex(mouse || !open ? s.index : null);
                }}
                className="group flex w-full items-center justify-between gap-4 py-4 text-left md:py-5"
              >
                <span className="flex items-baseline gap-4 md:gap-8">
                  <span className="mono-label w-8 shrink-0 text-paper/40 transition-colors group-hover:text-signal">
                    {s.index}
                  </span>

                  <span className="font-display text-2xl leading-none transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl md:text-4xl">
                    {s.title}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 md:size-11 ${
                    open
                      ? "-rotate-12 scale-110 border-[#FD802E] bg-[#FD802E]/10 text-[#FD802E]"
                      : "border-paper/15 text-paper/40"
                  }`}
                >
                  <CameraIcon />
                </span>
              </button>

              <div
                id={`service-panel-${s.index}`}
                className={
                  open
                    ? "film-panel relative isolate mb-8 grid grid-cols-1 gap-6 overflow-hidden px-5 py-10 md:grid-cols-12 md:items-center md:px-8"
                    : "hidden"
                }
              >
                <div
                  aria-hidden="true"
                  className="film-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.12] mix-blend-overlay"
                />

                <p
                  className={`max-w-[46ch] text-[15px] leading-relaxed text-paper/80 ${
                    s.thumbs.length > 0
                      ? "md:col-span-5"
                      : "md:col-span-12"
                  }`}
                >
                  {s.line}
                </p>

                {s.thumbs.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 md:col-span-7 md:pl-10">
                    {s.thumbs.slice(0, 3).map((t, i) => (
                      <div
                        key={`${t.media.src}-${i}`}
                        className={`group relative aspect-[4/3] overflow-hidden border border-paper/20 transition-transform duration-300 hover:z-10 hover:scale-105 ${
                          ["-rotate-2", "rotate-1", "-rotate-1"][i]
                        }`}
                      >
                        <Image
                          src={t.media.src}
                          alt={t.alt}
                          fill
                          sizes="(min-width: 768px) 15vw, 28vw"
                          quality={70}
                          placeholder={
                            t.media.blurDataURL ? "blur" : "empty"
                          }
                          blurDataURL={t.media.blurDataURL}
                          className="object-cover"
                        />

                        <CropMarks className="opacity-50" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
