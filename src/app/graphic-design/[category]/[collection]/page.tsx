import type { Metadata } from "next";
import { graphicDesign } from "@/content/graphic-design";
import { CollectionView, collectionMeta } from "@/components/site/discipline/views";

type Props = { params: Promise<{ category: string; collection: string }> };

export function generateStaticParams() {
  return graphicDesign.categories.flatMap((c) =>
    c.collections.map((col) => ({ category: c.slug, collection: col.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, collection } = await params;
  return collectionMeta(graphicDesign, category, collection);
}

export default async function Page({ params }: Props) {
  const { category, collection } = await params;
  return <CollectionView content={graphicDesign} categorySlug={category} collectionSlug={collection} />;
}
