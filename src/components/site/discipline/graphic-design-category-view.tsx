
import { notFound } from "next/navigation";

import type { Category, Media } from "@/content/content-types";
import type { Discipline } from "@/content/types";

import { Breadcrumb } from "./breadcrumb";
import { MediaGrid } from "./media-grid";
import { PageHero, PageSection, PageShell } from "./shell";

type DirectMediaCategory = Category & {
  images: Media[];
};

type DirectMediaContent = {
  discipline: Discipline;
  categories: DirectMediaCategory[];
};

type Props = {
  content: DirectMediaContent;
  categorySlug: string;
};

export function DirectMediaCategoryView({
  content,
  categorySlug,
}: Props) {
  const category = content.categories.find(
    (item) => item.slug === categorySlug
  );

  if (!category) notFound();

  const images = category.images ?? [];
  const imageCount = String(images.length).padStart(2, "0");

  return (
    <PageShell>
      <PageHero
        title={category.title}
        countLabel={`${imageCount} ${images.length === 1 ? "ITEM" : "ITEMS"}`}
        description={category.description}
        crumbs={
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              {
                label: content.discipline === "film"
                  ? "Videography"
                  : content.discipline === "branding"
                    ? "Branding"
                    : "Graphic Design",
                href: `/${content.discipline}`,
              },
              { label: category.title },
            ]}
          />
        }
      />

      <PageSection
        label={`EXPLORE ${category.title.toUpperCase()}`}
        count={`${imageCount} ITEMS`}
      >
        {images.length > 0 ? (
          <MediaGrid media={images} />
        ) : (
          <div className="flex min-h-56 flex-col items-center justify-center border border-paper/10 bg-paper/[0.02] text-center">
            <p className="mono-label text-[#F28C28]">
              NO WORK YET
            </p>
            <p className="mt-3 max-w-sm text-sm text-paper/40">
              New work for this category will be added soon.
            </p>
          </div>
        )}
      </PageSection>
    </PageShell>
  );
}

// Keep the existing Graphic Design import working.
export const GraphicDesignCategoryView = DirectMediaCategoryView;
