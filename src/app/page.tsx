
import type { Metadata } from "next";

import { Hero } from "@/components/site/hero";
import { Manifesto } from "@/components/site/manifesto";
import { Showreel } from "@/components/site/showreel";
import { SelectedWork } from "@/components/site/selected-work";
import { Services, type ServiceRow } from "@/components/site/services";
import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";
import Footer from "@/components/site/footer";
import { BehindTheScenes } from "@/components/site/behind-the-scenes";
import { Brands } from "@/components/site/Brand";
import { FilmReel } from "@/components/site/film-reel";

import { passageFilms } from "@/content/film";
import { photographyCategories } from "@/content/photography";

export const metadata: Metadata = {
  title: "OGINGA® : Photography · Design · Videography",
  description:
    "Portfolio of Victor Oginga (MUFASA®) — photographer, graphic designer, filmmaker, brand-identity designer and campaign creative director.",
};

/* -----------------------------------------
   PHOTOGRAPHY THUMBNAILS
------------------------------------------ */

const photographyThumbs: ServiceRow["thumbs"] = photographyCategories
  .flatMap((category) =>
    category.collections.flatMap((collection) => [
      collection.cover,
      ...collection.images,
    ])
  )
  .slice(0, 3)
  .map((image) => ({
    media: {
      kind: "image" as const,
      src: image.src,
      alt: image.alt,
    },
    alt: image.alt,
  }));

/* -----------------------------------------
   TEMPORARY SERVICE PLACEHOLDERS
------------------------------------------ */

const placeholderThumbs: ServiceRow["thumbs"] = [
  {
    media: {
      kind: "image",
      src: "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410579/y.jpg",
      alt: "Graphic design preview",
    },
    alt: "Graphic design preview",
  },
  {
    media: {
      kind: "image",
      src: "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410578/x.jpg",
      alt: "Videography preview",
    },
    alt: "Videography preview",
  },
  {
    media: {
      kind: "image",
      src: "https://res.cloudinary.com/lbs3zryh/image/upload/q_auto,f_auto/v1797410578/w.jpg",
      alt: "Brand identity preview",
    },
    alt: "Brand identity preview",
  },
];

/* -----------------------------------------
   SERVICES
------------------------------------------ */

const serviceRows: ServiceRow[] = [
  {
    index: "01",
    title: "Photography",
    line: "Editorial, documentary and still-life photography, from first frame to final grade.",
    thumbs: photographyThumbs,
  },
  {
    index: "02",
    title: "Graphic Design",
    line: "Posters, editorial layouts and print systems built on grids, type and paper.",
    thumbs: placeholderThumbs,
  },
  {
    index: "03",
    title: "Videography",
    line: "Short films and brand motion — treatment, direction and edit.",
    thumbs: placeholderThumbs,
  },
  {
    index: "04",
    title: "Branding & Identity",
    line: "Marks, stationery, packaging and type systems that hold together in the wild.",
    thumbs: placeholderThumbs,
  },
  {
    index: "05",
    title: "Campaign & Creative Direction",
    line: "Concept-to-out-of-home campaign direction across print, film and environment.",
    thumbs: placeholderThumbs,
  },
];

/* -----------------------------------------
   HOMEPAGE
------------------------------------------ */

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ discipline?: string }>;
}) {
  const { discipline } = await searchParams;

  return (
    <>
      <Hero />
      <Manifesto />
      <Showreel />
      <About />

      <SelectedWork initialDiscipline={discipline ?? null} />

      <FilmReel films={passageFilms} />

      <Services rows={serviceRows} />

      <BehindTheScenes />
      <Brands />

      <Contact
        providerConfigured={Boolean(
          process.env.RESEND_API_KEY || process.env.CONTACT_WEBHOOK_URL
        )}
      />

      <Footer />
    </>
  );
}
