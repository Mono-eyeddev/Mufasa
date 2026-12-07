
import type { Category, DisciplineContent, Media } from "./content-types";

export interface VideographyCategory extends Category {
  images: Media[];
}

export type VideographyContent = Omit<DisciplineContent, "categories"> & {
  categories: VideographyCategory[];
};

const placeholder = {
  kind: "image" as const,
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
