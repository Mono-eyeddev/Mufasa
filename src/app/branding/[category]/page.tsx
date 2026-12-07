
import type { Metadata } from "next";

import { branding } from "@/content/branding";
import { categoryMeta } from "@/components/site/discipline/views";
import { DirectMediaCategoryView } from "@/components/site/discipline/graphic-design-category-view";

type Props = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return branding.categories.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { category } = await params;
  return categoryMeta(branding, category);
}

export default async function Page({ params }: Props) {
  const { category } = await params;

  return (
    <DirectMediaCategoryView
      content={branding}
      categorySlug={category}
    />
  );
}
