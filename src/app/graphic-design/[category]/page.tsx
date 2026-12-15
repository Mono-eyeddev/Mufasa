
import type { Metadata } from "next";

import { Hero } from "@/components/site/hero";
import { Manifesto } from "@/components/site/manifesto";
import { Showreel } from "@/components/site/showreel";
import { SelectedWork } from "@/components/site/selected-work";
import { FilmReel } from "@/components/site/film-reel";
import { Services, type ServiceRow } from "@/components/site/services";
import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";
import Footer from "@/components/site/footer";
import { BehindTheScenes } from "@/components/site/behind-the-scenes";
import { Brands } from "@/components/site/Brand";

import { film } from "@/content/film";

export const metadata: Metadata = {
  title: "OGINGA® : Photography · Design · Videography",
  description:
    "Portfolio of Victor Oginga (MUFASA®) — photographer, graphic designer, filmmaker, brand-identity designer and campaign creative director.",
};

const serviceRows: ServiceRow[] = [
  {
    index: "01",
    title: "Photography",
    line: "Editorial, documentary and still-life photography, from first frame to final grade.",
    thumbs: [],
  },
  {
    index: "02",
    title: "Graphic Design",
    line: "Posters, editorial layouts and print systems built on grids, type and paper.",
    thumbs: [],
  },
  {
    index: "03",
    title: "Videography",
    line: "Short films and brand motion — treatment, direction and edit.",
    thumbs: [],
  },
  {
    index: "04",
    title: "Branding & Identity",
    line: "Marks, stationery, packaging and type systems that hold together in the wild.",
    thumbs: [],
  },
  {
    index: "05",
    title: "Campaign & Creative Direction",
    line: "Concept-to-out-of-home campaign direction across print, film and environment.",
    thumbs: [],
  },
];

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ discipline?: string }>;
}) {
  const { discipline } = await searchParams;

  const films = film.categories.flatMap((category) => {
    const cover = category.cover ?? category.images[0];

    if (!cover) return [];

    return [
      {
        title: category.title,
        cover,
        discipline: "Videography",
        role: category.description ?? category.title,
      },
    ];
  });

  return (
    <>
      <Hero />
      <Manifesto />
      <Showreel />
      <About />
      <SelectedWork initialDiscipline={discipline ?? null} />
      <FilmReel films={films} />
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
