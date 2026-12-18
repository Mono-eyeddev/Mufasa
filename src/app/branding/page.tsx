import type { Metadata } from "next";
import { branding } from "@/content/branding";
import { DisciplineIndexView } from "@/components/site/discipline/views";

export const metadata: Metadata = { title: "Branding" };

export default function Page() {
  return <DisciplineIndexView content={branding} />;
}
