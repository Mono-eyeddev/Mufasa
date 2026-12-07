
import type { Category, DisciplineContent, Media } from "./content-types";

export interface BrandingCategory extends Category {
  images: Media[];
}

export type BrandingContent = Omit<DisciplineContent, "categories"> & {
  categories: BrandingCategory[];
};

const placeholder = {
  kind: "image" as const,
  src: "https://res.cloudinary.com/iqflnx83/image/upload/q_auto/f_auto/v1794391313/DSC04798_result.webp",
  alt: "Temporary branding category placeholder",
  placeholder: true,
};

export const branding: BrandingContent = {
  discipline: "branding",
  title: "Branding",

  description:
    "A collection of brand identities, visual systems and creative direction.",

  categories: [
    {
      slug: "brand-identity",
      title: "Brand Identity",
      description: "Complete visual identities and brand systems.",
      cover: placeholder,
      images: [{ ...placeholder }],
      collections: [],
    },
    {
      slug: "logo-design",
      title: "Logo Design",
      description: "Logomarks, wordmarks and visual brand symbols.",
      cover: placeholder,
      images: [{ ...placeholder }],
      collections: [],
    },
    {
      slug: "brand-guidelines",
      title: "Brand Guidelines",
      description: "Brand standards, visual rules and identity documentation.",
      cover: placeholder,
      images: [{ ...placeholder }],
      collections: [],
    },
    {
      slug: "packaging",
      title: "Packaging",
      description: "Packaging systems, product labels and brand applications.",
      cover: placeholder,
      images: [{ ...placeholder }],
      collections: [],
    },
    {
      slug: "campaign-identity",
      title: "Campaign Identity",
      description: "Campaign visuals, creative direction and branded communications.",
      cover: placeholder,
      images: [{ ...placeholder }],
      collections: [],
    },
  ],
};
