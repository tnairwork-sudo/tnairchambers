import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PracticeMemorandumView from "@/components/PracticeMemorandumView";
import {
  getPracticeMemorandum,
  listPracticeMemoranda,
  memorandumMetadata,
} from "@/lib/practice-memorandum";

interface EditionPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return listPracticeMemoranda().map((edition) => ({ slug: edition.slug }));
}

export async function generateMetadata({
  params,
}: EditionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const edition = getPracticeMemorandum(slug);
  if (!edition) return {};
  return memorandumMetadata(edition);
}

export default async function PracticeMemorandumEditionPage({
  params,
}: EditionPageProps) {
  const { slug } = await params;
  const edition = getPracticeMemorandum(slug);
  if (!edition) notFound();

  return (
    <PracticeMemorandumView
      edition={edition}
      editions={listPracticeMemoranda()}
    />
  );
}
