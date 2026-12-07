
import type { Category, DisciplineContent, Media } from "./content-types";

export interface GraphicDesignCategory extends Category {
  images: Media[];
}

export type GraphicDesignContent = Omit<DisciplineContent, "categories"> & {
  categories: GraphicDesignCategory[];
};

export const graphicDesign: GraphicDesignContent = {
  discipline: "graphic-design",
  title: "Graphic Design",

  description:
    "A collection of visual compositions, creative experiments, and graphic design projects.",

  categories: [
    {
      slug: "posters",
      title: "Posters",
      description:
        "Event posters, promotional artwork, and experimental compositions.",

      cover: {
        kind: "image",
        src: "https://res.cloudinary.com/iqflnx83/image/upload/q_auto,f_auto/graphic-design/posters",
        alt: "Poster design collection",
      },

      images: [
        {
  kind: "image",
  src: "https://res.cloudinary.com/iqflnx83/image/upload/q_auto/f_auto/v1794391313/DSC04798_result.webp",
  alt: "Temporary graphic design placeholder",
},
      ],

      collections: [],
    },

    {
      slug: "print-editorial",
      title: "Print & Editorial",
      description:
        "Brochures, flyers, magazines, publications, and printed materials.",

      cover: {
        kind: "image",
        src: "https://res.cloudinary.com/iqflnx83/image/upload/q_auto,f_auto/graphic-design/print-editorial",
        alt: "Print and editorial design collection",
      },

      images: [
        // Add print and editorial images here.
      ],

      collections: [],
    },

    {
      slug: "social-media",
      title: "Social Media",
      description:
        "Digital campaigns, social content, and promotional graphics.",

      cover: {
        kind: "image",
        src: "https://res.cloudinary.com/iqflnx83/image/upload/q_auto,f_auto/graphic-design/social-media",
        alt: "Social media design collection",
      },

      images: [
        // Add social media images here.
      ],

      collections: [],
    },

    {
      slug: "cover-art",
      title: "Album & Cover Art",
      description:
        "Music artwork, album covers, and visual releases.",

      cover: {
        kind: "image",
        src: "https://res.cloudinary.com/iqflnx83/image/upload/q_auto,f_auto/graphic-design/cover-art",
        alt: "Album and cover art collection",
      },

      images: [
        // Add album and cover art images here.
      ],

      collections: [],
    },

    {
      slug: "packaging",
      title: "Packaging",
      description:
        "Product packaging, labels, and packaging concepts.",

      cover: {
        kind: "image",
        src: "https://res.cloudinary.com/iqflnx83/image/upload/q_auto,f_auto/graphic-design/packaging",
        alt: "Packaging design collection",
      },

      images: [
        // Add packaging images here.
      ],

      collections: [],
    },
  ],
};
