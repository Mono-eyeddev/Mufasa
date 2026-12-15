
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatedHeading } from "@/components/site/animated-heading";
import StarBorder from "./StarBorder";
import ChromaGrid from "./ChromaGrid";
import { Reveal } from "./reveal";

import {
  DISCIPLINE_LABEL,
  DISCIPLINES,
  type Discipline,
} from "@/content/types";

import { photographyCategories } from "@/content/photography";
import { graphicDesign } from "@/content/graphic-design";
import { film } from "@/content/film";
import { branding } from "@/content/branding";

/* ───────────────────────── TYPES ───────────────────────── */

type WorkGridItem = {
  image: string;
  alt: string;
  title: string;
  subtitle: string;
  accent: string;
  url: string;
};

type CategorySource = {
  slug: string;
  title: string;
  cover?: {
    src: string;
    alt: string;
  };
  collections: {
    cover?: {
      src: string;
      alt: string;
    };
  }[];
};

type DisciplineCounts = Record<Discipline, number>;

/* ───────────────────────── DISPLAY SETTINGS ───────────────────────── */

const INITIAL_VISIBLE_ITEMS = 6;

/* ───────────────────────── SVG HELPERS ───────────────────────── */

function escapeSvgText(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;",
    };

    return entities[char];
  });
}

/* ───────────────────────── GENERAL PLACEHOLDER ───────────────────────── */

function createPlaceholder(title: string, index: number) {
  const number = String(index + 1).padStart(2, "0");
  const safeTitle = escapeSvgText(title).slice(0, 40);

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#233D4C"/>
          <stop offset="100%" stop-color="#080808"/>
        </linearGradient>

        <pattern id="grid" width="35" height="35" patternUnits="userSpaceOnUse">
          <path d="M35 0H0V35" fill="none" stroke="#ECE7DC" stroke-opacity=".12"/>
        </pattern>
      </defs>

      <rect width="800" height="600" fill="url(#bg)"/>
      <rect width="800" height="600" fill="url(#grid)"/>

      <circle cx="650" cy="120" r="180" fill="#F28C28" opacity=".07"/>
      <circle cx="120" cy="520" r="200" fill="#F28C28" opacity=".05"/>

      <text x="65" y="270"
        fill="#ECE7DC" opacity=".12"
        font-size="190" font-family="Arial"
        font-weight="bold">${number}</text>

      <text x="65" y="490"
        fill="#F28C28"
        font-size="32" font-family="Arial"
        letter-spacing="5">OGINGA®</text>

      <text x="65" y="535"
        fill="#ECE7DC" opacity=".75"
        font-size="25" font-family="Arial">${safeTitle}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* ───────────────────────── GRAPHIC DESIGN PLACEHOLDERS ───────────────────────── */

function createGraphicDesignPlaceholder(
  title: string,
  index: number
) {
  const label = escapeSvgText(title.toUpperCase());

  const layouts = [
    `
      <circle cx="590" cy="250" r="175" fill="#F28C28"/>
      <circle cx="590" cy="250" r="115" fill="#233D4C"/>
      <circle cx="590" cy="250" r="55" fill="#ECE7DC"/>

      <path d="M70 90H360M70 105H290"
        stroke="#ECE7DC" stroke-width="5"/>

      <text x="65" y="330"
        fill="#ECE7DC" font-size="112"
        font-weight="900">ART</text>

      <text x="70" y="405"
        fill="#F28C28" font-size="32"
        letter-spacing="8">IN MOTION</text>
    `,

    `
      <rect x="65" y="70" width="300" height="430" fill="#ECE7DC"/>
      <rect x="385" y="70" width="350" height="430" fill="#F28C28"/>

      <text x="90" y="185"
        fill="#080808" font-size="76"
        font-weight="900">FORM</text>

      <text x="90" y="260"
        fill="#080808" font-size="76"
        font-weight="900">AND</text>

      <text x="90" y="335"
        fill="#080808" font-size="76"
        font-weight="900">SPACE</text>

      <path d="M415 110V460"
        stroke="#080808" stroke-width="3"/>

      <circle cx="575" cy="285" r="100" fill="#233D4C"/>
    `,

    `
      <rect x="90" y="70" width="620" height="420"
        rx="12" fill="#F28C28"/>

      <rect x="120" y="100" width="560" height="360"
        rx="8" fill="#233D4C"/>

      <circle cx="560" cy="245" r="105" fill="#ECE7DC"/>
      <circle cx="560" cy="245" r="65" fill="#F28C28"/>

      <text x="155" y="220"
        fill="#ECE7DC" font-size="72"
        font-weight="900">MAKE</text>

      <text x="155" y="300"
        fill="#ECE7DC" font-size="72"
        font-weight="900">NOISE.</text>

      <path d="M155 345H430"
        stroke="#F28C28" stroke-width="5"/>
    `,

    `
      <rect x="120" y="45" width="460" height="460" fill="#233D4C"/>

      <circle cx="350" cy="275" r="175" fill="#F28C28"/>
      <circle cx="350" cy="275" r="125" fill="#080808"/>
      <circle cx="350" cy="275" r="75" fill="#ECE7DC"/>
      <circle cx="350" cy="275" r="18" fill="#F28C28"/>

      <text x="610" y="160"
        fill="#ECE7DC" font-size="25"
        letter-spacing="5">SIDE A</text>

      <path d="M610 185H735"
        stroke="#F28C28" stroke-width="4"/>

      <text x="610" y="440"
        fill="#ECE7DC" font-size="22">VISUAL</text>

      <text x="610" y="470"
        fill="#ECE7DC" font-size="22">IDENTITY</text>
    `,

    `
      <path d="M180 175L410 75L650 175L410 280Z" fill="#ECE7DC"/>
      <path d="M180 175V410L410 510V280Z" fill="#F28C28"/>
      <path d="M410 280V510L650 410V175Z" fill="#233D4C"/>

      <path d="M410 75V280"
        stroke="#080808" stroke-width="4"/>

      <text x="250" y="365"
        fill="#080808" font-size="42"
        font-weight="900">FORM</text>

      <text x="450" y="375"
        fill="#ECE7DC" font-size="34"
        font-weight="900">OBJECT</text>
    `,
  ];

  const composition = layouts[index % layouts.length];

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <pattern id="grid" width="30" height="30"
          patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30"
            fill="none"
            stroke="#ECE7DC"
            stroke-opacity=".08"/>
        </pattern>
      </defs>

      <rect width="800" height="600" fill="#080808"/>
      <rect width="800" height="600" fill="url(#grid)"/>

      ${composition}

      <path d="M65 535H735"
        stroke="#ECE7DC"
        stroke-opacity=".35"/>

      <text x="65" y="570"
        fill="#F28C28"
        font-size="19"
        font-family="Arial"
        letter-spacing="5">OGINGA®</text>

      <text x="735" y="570"
        text-anchor="end"
        fill="#ECE7DC"
        font-size="17"
        font-family="Arial"
        letter-spacing="2">${label}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* ───────────────────────── CATEGORY MAPPER ───────────────────────── */

function makeCategoryItems(
  discipline: Discipline,
  categories: CategorySource[]
): WorkGridItem[] {
  return categories.map((category, index) => {
    const cover =
      category.cover?.src
        ? category.cover
        : category.collections.find(
            (collection) => Boolean(collection.cover?.src)
          )?.cover;

    const placeholder =
      discipline === "graphic-design"
        ? createGraphicDesignPlaceholder(category.title, index)
        : createPlaceholder(category.title, index);

    return {
      image: cover?.src || placeholder,

      alt:
        cover?.alt ||
        `${category.title} — ${DISCIPLINE_LABEL[discipline]}`,

      title: category.title,

      subtitle: `${category.collections.length} ${
        category.collections.length === 1
          ? "collection"
          : "collections"
      }`,

      accent: "#F28C28",

      url: `/${discipline}/${encodeURIComponent(category.slug)}`,
    };
  });
}

/* ───────────────────────── DISCIPLINE CONTENT ───────────────────────── */

const categoryItemsByDiscipline: Record<
  Discipline,
  WorkGridItem[]
> = {
  photography: makeCategoryItems(
    "photography",
    photographyCategories
  ),

  "graphic-design": makeCategoryItems(
    "graphic-design",
    graphicDesign.categories
  ),

  film: makeCategoryItems(
    "film",
    film.categories
  ),

  branding: makeCategoryItems(
    "branding",
    branding.categories
  ),
};

/* ───────────────────────── COUNTS ───────────────────────── */

const DISCIPLINE_COUNTS: DisciplineCounts = {
  photography: categoryItemsByDiscipline.photography.length,
  "graphic-design": categoryItemsByDiscipline["graphic-design"].length,
  film: categoryItemsByDiscipline.film.length,
  branding: categoryItemsByDiscipline.branding.length,
};

/* ───────────────────────── FILTERS ───────────────────────── */

const FILTERS: {
  key: Discipline | "all";
  label: string;
}[] = [
  { key: "all", label: "All" },
  ...DISCIPLINES.map((discipline) => ({
    key: discipline,
    label: DISCIPLINE_LABEL[discipline],
  })),
];

/* ───────────────────────── FILTER NAVIGATION ───────────────────────── */

export function WorkFilterPills({
  counts,
  active,
  onChange,
  idPrefix = "filter",
}: {
  counts: DisciplineCounts;
  active: Discipline | "all";
  onChange: (discipline: Discipline | "all") => void;
  idPrefix?: string;
}) {
  const allCount = Object.values(counts).reduce(
    (total, count) => total + count,
    0
  );

  return (
    <div
      role="group"
      aria-label="Filter work by discipline"
      className="flex w-full flex-wrap items-center justify-center gap-3"
    >
      {FILTERS.map((filter) => {
        const count =
          filter.key === "all"
            ? allCount
            : counts[filter.key];

        const isActive = active === filter.key;

        return (
          <StarBorder
            key={filter.key}
            id={`${idPrefix}-${filter.key}`}
            color="#F28C28"
            trailColor="#F28C28"
            duration={4}
            direction="clockwise"
            stars={1}
            trailLength={0.3}
            thickness={1}
            radius={20}
            glow={0.6}
            sparkle={false}
            hover="lap"
            clickPulse
            theme="dark"
            backgroundColor={isActive ? "#233D4C" : "#080808"}
            textColor="#ECE7DC"
            borderColor="#233D4C"
            className="
              mono-label min-h-[36px] shrink-0
              px-3 py-2 text-[10px] tracking-wider
              transition-colors
            "
            aria-pressed={isActive}
            onClick={() => onChange(filter.key)}
          >
            <span className="flex items-center gap-2">
              {isActive && (
                <span
                  aria-hidden="true"
                  className="text-[#F28C28]"
                >
                  ●
                </span>
              )}

              {filter.label}

              <span className="opacity-50">
                ({count})
              </span>
            </span>
          </StarBorder>
        );
      })}
    </div>
  );
}

/* ───────────────────────── SELECTED WORK ───────────────────────── */

export function SelectedWork({
  initialDiscipline,
}: {
  initialDiscipline?: string | null;
  projects?: unknown[];
}) {
  const [active, setActive] = useState<Discipline | "all">(
    initialDiscipline &&
      (DISCIPLINES as string[]).includes(initialDiscipline)
      ? (initialDiscipline as Discipline)
      : "all"
  );

  const [showAll, setShowAll] = useState(false);

  const [cursor, setCursor] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const [finePointer, setFinePointer] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);

  /* ───────────────────────── FILTER + URL STATE ───────────────────────── */

  const change = (discipline: Discipline | "all") => {
    setActive(discipline);
    setShowAll(false);

    const url = new URL(window.location.href);

    if (discipline === "all") {
      url.searchParams.delete("discipline");
    } else {
      url.searchParams.set("discipline", discipline);
    }

    window.history.replaceState(null, "", url);
  };

  /* ───────────────────────── POINTER DETECTION ───────────────────────── */

  useEffect(() => {
    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const sync = () => {
      setFinePointer(mq.matches);

      if (!mq.matches) {
        setCursor(null);
      }
    };

    sync();
    mq.addEventListener("change", sync);

    const onMove = (event: MouseEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect();

      if (!rect) return;

      const inside =
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom &&
        event.clientX >= rect.left &&
        event.clientX <= rect.right;

      setCursor(
        inside
          ? { x: event.clientX, y: event.clientY }
          : null
      );
    };

    window.addEventListener("mousemove", onMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      mq.removeEventListener("change", sync);
    };
  }, []);

  /* ───────────────────────── FILTERED GRID ───────────────────────── */

  const gridItems = useMemo(() => {
    if (active === "all") {
      return DISCIPLINES.flatMap(
        (discipline) => categoryItemsByDiscipline[discipline]
      );
    }

    return categoryItemsByDiscipline[active];
  }, [active]);

  const visibleItems =
    active === "all" && !showAll
      ? gridItems.slice(0, INITIAL_VISIBLE_ITEMS)
      : gridItems;

  const hasMoreItems =
    active === "all" &&
    gridItems.length > INITIAL_VISIBLE_ITEMS;

  /* ───────────────────────── RENDER ───────────────────────── */

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="work-heading"
      className="band-ink px-gutter pt-20 pb-24 text-paper"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <p className="mono-label text-paper/50">
            ( Selected work )
          </p>

          <h2
            id="work-heading"
            className="font-display mt-6 text-6xl md:text-7xl"
          >
            The{" "}
            <AnimatedHeading as="span" className="inline-flex">
              work
            </AnimatedHeading>
            <span className="text-signal neon-text">.</span>
          </h2>
        </Reveal>
      </div>

      <Reveal delay={0.12} className="mt-10">
        <WorkFilterPills
          counts={DISCIPLINE_COUNTS}
          active={active}
          onChange={change}
          idPrefix="home-filter"
        />
      </Reveal>

      {gridItems.length > 0 ? (
        <>
          {/* GRID + BOTTOM FADE */}

          <div className="relative mt-12">
            <ChromaGrid
              items={visibleItems}
              columns={3}
              minCardWidth={180}
              gap={24}
              radius={260}
              softness={0.65}
              damping={0.45}
              grayscale={1}
              dim={0.08}
              glow={0.5}
              borderGlow={1}
              aspectRatio="4 / 3"
              cardRadius={2}
              showInfo
              theme="dark"
              className=""
            />

            {/* GRADUAL BOTTOM FADE */}

            {hasMoreItems && !showAll && (
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  inset-x-0 bottom-0 z-10
                  h-36
                  bg-gradient-to-b
                  from-transparent
                  via-[#080808]/75
                  to-[#080808]
                "
              />
            )}
          </div>

          {/* SHOW MORE / SHOW LESS */}

          {hasMoreItems && (
            <Reveal delay={0.08}>
              <div className="mt-10 flex justify-center">
                <StarBorder
                  color="#F28C28"
                  trailColor="#F28C28"
                  duration={4}
                  direction="clockwise"
                  stars={1}
                  trailLength={0.3}
                  thickness={1}
                  radius={20}
                  glow={0.6}
                  sparkle={false}
                  hover="lap"
                  clickPulse
                  theme="dark"
                  backgroundColor="#080808"
                  textColor="#ECE7DC"
                  borderColor="#233D4C"
                  className="
                    mono-label min-h-[42px]
                    min-w-[160px] px-6 py-3
                    text-[10px] tracking-[0.2em]
                    transition-colors
                  "
                  onClick={() => setShowAll((previous) => !previous)}
                  aria-expanded={showAll}
                >
                  <span className="flex items-center justify-center gap-3">
                    {showAll ? "SHOW LESS" : "SHOW MORE"}

                    <span
                      aria-hidden="true"
                      className={`
                        inline-block text-[#F28C28]
                        transition-transform duration-300
                        ${showAll ? "rotate-180" : ""}
                      `}
                    >
                      ↓
                    </span>
                  </span>
                </StarBorder>
              </div>
            </Reveal>
          )}
        </>
      ) : (
        <div
          className="
            mt-12 flex min-h-[220px] flex-col
            items-center justify-center
            border-b border-paper/15 text-center
          "
        >
          <span className="font-display text-5xl text-paper/20">
            00
          </span>

          <p
            className="
              mono-label mt-3 text-[10px]
              tracking-[0.2em] text-paper/45
            "
          >
            NO CATEGORIES AVAILABLE
          </p>

          <button
            type="button"
            onClick={() => change("all")}
            className="
              mono-label mt-5 text-[10px]
              tracking-[0.15em] text-signal
              hover:text-paper
            "
          >
            VIEW ALL WORK →
          </button>
        </div>
      )}

      {finePointer && cursor && (
        <div
          aria-hidden="true"
          className="
            neon-box pointer-events-none fixed
            z-40 rounded-[20px]
            bg-signal px-3.5 py-2
          "
          style={{
            left: cursor.x + 14,
            top: cursor.y + 14,
          }}
        >
          <span className="mono-label text-ink">
            View
          </span>
        </div>
      )}
    </section>
  );
}
