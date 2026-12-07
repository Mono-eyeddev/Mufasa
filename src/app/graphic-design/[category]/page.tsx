
import type { Metadata } from "next";

import { graphicDesign } from "@/content/graphic-design";
import { categoryMeta } from "@/components/site/discipline/views";
import { GraphicDesignCategoryView } from "@/components/site/discipline/graphic-design-category-view";

type Props = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return graphicDesign.categories.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { category } = await params;
  return categoryMeta(graphicDesign, category);
}

export default async function Page({ params }: Props) {
  const { category } = await params;

  return (
    <GraphicDesignCategoryView
      content={graphicDesign}
      categorySlug={category}
    />
  );
}
