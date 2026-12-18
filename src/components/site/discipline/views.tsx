import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { DisciplineContent, Media } from "@/content/content-types";
import { DISCIPLINE_LABEL } from "@/content/types";
import { categoryCover, findCategory, findCollection, imageOf } from "@/lib/discipline";
import { Breadcrumb } from "./breadcrumb";
import { EmptyState } from "./empty-state";
import { MediaGrid } from "./media-grid";
import { CoverImage } from "./media-view";
import { PageHero, PageSection, PageShell } from "./shell";

const pad = (n: number) => String(n).padStart(2, "0");
const count = (n: number, one: string, many: string) => `${pad(n)} ${n === 1 ? one : many}`;

/** Card styled exactly like the photography archive cards. */
function Card({
  href,
  label,
  title,
  meta,
  cover,
  index,
}: {
  href: string;
  label: string;
  title: string;
  meta: string;
  cover?: Media;
  index: number;
}) {
  return (
    <li>
      <Link
        href={href}
        className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F28C28]"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-[#233D4C]/30">
          {imageOf(cover) ? (
            <CoverImage media={cover} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#233D4C] via-[#111] to-[#080808]">
              <span className="font-display text-8xl text-[#ECE7DC]/[0.06]">{pad(index + 1)}</span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/10 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 md:p-7">
            <div>
              <p className="mono-label mb-3 text-[#F28C28]">
                {label} {pad(index + 1)}
              </p>
              <h2 className="font-display text-3xl text-[#ECE7DC] md:text-4xl">{title}</h2>
              <p className="mt-2 text-xs text-[#ECE7DC]/50">{meta}</p>
            </div>

            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ECE7DC]/30 text-lg text-[#ECE7DC] transition-all duration-300 group-hover:border-[#F28C28] group-hover:bg-[#F28C28] group-hover:text-[#080808]"
            >
              ↗
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}

const GRID = "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3";

/* ── /{discipline} ─────────────────────────────────────────── */

export function DisciplineIndexView({ content }: { content: DisciplineContent }) {
  const label = DISCIPLINE_LABEL[content.discipline];
  const n = content.categories.length;
  return (
    <PageShell>
      <PageHero
        title={label}
        countLabel={`${n} ${n === 1 ? "CATEGORY" : "CATEGORIES"}`}
        description={content.description}
      />
      <PageSection label="Explore by category" count={count(n, "CATEGORY", "CATEGORIES")}>
        {n === 0 ? (
          <EmptyState
            title={`NO ${label.toUpperCase()} WORK PUBLISHED YET`}
            message="This archive is being prepared. Check back soon."
            href="/"
            linkLabel="BACK HOME →"
          />
        ) : (
          <ul className={GRID}>
            {content.categories.map((category, i) => (
              <Card
                key={category.slug}
                href={`/${content.discipline}/${category.slug}`}
                label="CATEGORY"
                title={category.title}
                meta={`${category.collections.length} ${category.collections.length === 1 ? "collection" : "collections"}`}
                cover={categoryCover(category)}
                index={i}
              />
            ))}
          </ul>
        )}
      </PageSection>
    </PageShell>
  );
}

/* ── /{discipline}/{category} ──────────────────────────────── */

export function CategoryView({ content, categorySlug }: { content: DisciplineContent; categorySlug: string }) {
  const category = findCategory(content, categorySlug);
  if (!category) notFound();

  const label = DISCIPLINE_LABEL[content.discipline];
  const n = category.collections.length;
  return (
    <PageShell>
      <PageHero
        title={category.title}
        countLabel={`${n} ${n === 1 ? "COLLECTION" : "COLLECTIONS"}`}
        description={category.description}
        crumbs={
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label, href: `/${content.discipline}` },
              { label: category.title },
            ]}
          />
        }
      />
      <PageSection label="Explore by collection" count={count(n, "COLLECTION", "COLLECTIONS")}>
        {n === 0 ? (
          <EmptyState
            title="NO COLLECTIONS YET"
            message="Collections for this category are being prepared."
            href={`/${content.discipline}`}
            linkLabel={`← BACK TO ${label.toUpperCase()}`}
          />
        ) : (
          <ul className={GRID}>
            {category.collections.map((collection, i) => {
              const frames = collection.media.length + 1;
              return (
                <Card
                  key={collection.slug}
                  href={`/${content.discipline}/${category.slug}/${collection.slug}`}
                  label="COLLECTION"
                  title={collection.title}
                  meta={`${frames} ${frames === 1 ? "frame" : "frames"}`}
                  cover={collection.cover}
                  index={i}
                />
              );
            })}
          </ul>
        )}
      </PageSection>
    </PageShell>
  );
}

/* ── /{discipline}/{category}/{collection} ─────────────────── */

export function CollectionView({
  content,
  categorySlug,
  collectionSlug,
}: {
  content: DisciplineContent;
  categorySlug: string;
  collectionSlug: string;
}) {
  const category = findCategory(content, categorySlug);
  if (!category) notFound();
  const collection = findCollection(category, collectionSlug);
  if (!collection) notFound();

  const label = DISCIPLINE_LABEL[content.discipline];
  const gallery = [collection.cover, ...collection.media.filter((m) => m.src !== collection.cover.src)];
  const index = category.collections.indexOf(collection);
  const next = category.collections[(index + 1) % category.collections.length];

  return (
    <PageShell>
      <PageHero
        title={collection.title}
        countLabel={`${gallery.length} ${gallery.length === 1 ? "FRAME" : "FRAMES"}`}
        description={collection.description}
        crumbs={
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label, href: `/${content.discipline}` },
              { label: category.title, href: `/${content.discipline}/${category.slug}` },
              { label: collection.title },
            ]}
          />
        }
      />
      <PageSection label={category.title} count={count(gallery.length, "FRAME", "FRAMES")}>
        <MediaGrid media={gallery} />

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[#ECE7DC]/10 pt-8">
          <Link
            href={`/${content.discipline}/${category.slug}`}
            className="mono-label link-underline text-[#ECE7DC]/80 hover:text-[#ECE7DC]"
          >
            ← All {category.title}
          </Link>
          {next && next.slug !== collection.slug && (
            <Link
              href={`/${content.discipline}/${category.slug}/${next.slug}`}
              className="mono-label link-underline-accent text-[#ECE7DC]"
            >
              Next: {next.title} →
            </Link>
          )}
        </div>
      </PageSection>
    </PageShell>
  );
}

/* ── metadata ──────────────────────────────────────────────── */

export function categoryMeta(content: DisciplineContent, categorySlug: string): Metadata {
  const category = findCategory(content, categorySlug);
  if (!category) return { title: DISCIPLINE_LABEL[content.discipline] };
  return {
    title: `${category.title} — ${DISCIPLINE_LABEL[content.discipline]}`,
    description: category.description,
  };
}

export function collectionMeta(content: DisciplineContent, categorySlug: string, collectionSlug: string): Metadata {
  const category = findCategory(content, categorySlug);
  const collection = category && findCollection(category, collectionSlug);
  if (!category || !collection) return { title: DISCIPLINE_LABEL[content.discipline] };
  return {
    title: `${collection.title} — ${category.title}`,
    description: collection.description,
  };
}
