"use client";

import { useSearchParams } from "next/navigation";
import { SelectedWork } from "@/components/site/selected-work";

export function SelectedWorkFromUrl() {
  const discipline = useSearchParams().get("discipline");
  return <SelectedWork key={discipline ?? "all"} initialDiscipline={discipline} />;
}