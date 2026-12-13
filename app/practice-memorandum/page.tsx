import type { Metadata } from "next";
import PracticeMemorandumView from "@/components/PracticeMemorandumView";
import {
  getLatestPracticeMemorandum,
  listPracticeMemoranda,
  memorandumMetadata,
} from "@/lib/practice-memorandum";

export function generateMetadata(): Metadata {
  return memorandumMetadata(getLatestPracticeMemorandum());
}

export default function PracticeMemorandumPage() {
  const edition = getLatestPracticeMemorandum();

  return (
    <PracticeMemorandumView
      edition={edition}
      editions={listPracticeMemoranda()}
    />
  );
}
