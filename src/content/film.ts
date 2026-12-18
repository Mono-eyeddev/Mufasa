
import type { Category, DisciplineContent, Media } from "./content-types";

export interface VideographyCategory extends Category {
  images: Media[];
}

export type VideographyContent = Omit<DisciplineContent, "categories"> & {
  categories: VideographyCategory[];
};

type PassageFilm = {
  title: string;
  cover: Media;
  discipline?: string;
  role?: string;
};

const placeholder: Media = {
  kind: "image",
  src: "https://res.cloudinary.com/iqflnx83/image/upload/q_auto/f_auto/v1794391313/DSC04798_result.webp",
  alt: "Temporary videography category placeholder",
  placeholder: true,
};

export const film: VideographyContent = {
  discipline: "film",
  title: "Videography",

  description:
    "A collection of moving images, visual storytelling, films and motion projects.",

  categories: [
    {
      slug: "commercials",
      title: "Commercials",
      description: "Commercial films, promotional videos and brand advertisements.",
      cover: placeholder,
      images: [{ ...placeholder }],
      collections: [],
    },
    {
      slug: "music-videos",
      title: "Music Videos",
      description: "Music videos, performance films and visual interpretations.",
      cover: placeholder,
      images: [{ ...placeholder }],
      collections: [],
    },
    {
      slug: "short-films",
      title: "Short Films",
      description: "Narrative films, cinematic experiments and short-form stories.",
      cover: placeholder,
      images: [{ ...placeholder }],
      collections: [],
    },
    {
      slug: "documentaries",
      title: "Documentaries",
      description: "Documentary filmmaking and real-world visual storytelling.",
      cover: placeholder,
      images: [{ ...placeholder }],
      collections: [],
    },
    {
      slug: "event-films",
      title: "Event Films",
      description: "Event coverage, highlights and cinematic recaps.",
      cover: placeholder,
      images: [{ ...placeholder }],
      collections: [],
    },
  ],
};

/* ───────────────────────── PASSAGE ARCHIVE ───────────────────────── */

const passageSources = [
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410579/y.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410578/x.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410578/w.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410577/u.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410576/v.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410575/s.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410575/t.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410573/r.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410573/p.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410573/q.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410571/o.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410569/n.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410568/m.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410567/k.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410567/e.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410565/j.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410565/i.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410565/d.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410563/g.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410564/h.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410561/A.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410561/f.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410561/b.jpg",
  "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410560/c.jpg",
] as const;

export const passageFilms: PassageFilm[] = passageSources.map(
  (src, index) => {
    const number = String(index + 1).padStart(2, "0");

    return {
      title: `Archive Frame ${number}`,
      cover: {
        kind: "image",
        src,
        alt: `Videography archive frame ${number}`,
      },
      discipline: "Videography",
      role: "Visual archive",
    };
  },
);
