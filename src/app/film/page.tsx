import type { Metadata } from "next";
import { film } from "@/content/film";
import { DisciplineIndexView } from "@/components/site/discipline/views";

export const metadata: Metadata = { title: "Videography" };

export default function Page() {
  return <DisciplineIndexView content={film} />;
}
