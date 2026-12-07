import type { Metadata } from "next";
import { branding } from "@/content/branding";
import { CollectionView, collectionMeta } from "@/components/site/discipline/views";

type Props = { params: Promise<{ category: string; collection: string }> };

export function generateStaticParams() {
  return branding.categories.flatMap((c) =>
    c.collections.map((col) => ({ category: c.slug, collection: col.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, collection } = await params;
  return collectionMeta(branding, category, collection);
}

export default async function Page({ params }: Props) {
  const { category, collection } = await params;
  return <CollectionView content={branding} categorySlug={category} collectionSlug={collection} />;
}
