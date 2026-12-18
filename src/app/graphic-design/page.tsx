import type { Metadata } from "next";
import { graphicDesign } from "@/content/graphic-design";
import { DisciplineIndexView } from "@/components/site/discipline/views";

export const metadata: Metadata = { title: "Graphic Design" };

export default function Page() {
  return <DisciplineIndexView content={graphicDesign} />;
}
