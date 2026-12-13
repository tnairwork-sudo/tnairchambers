import { notFound } from "next/navigation";
import { getPracticeMemorandum } from "@/lib/practice-memorandum";
import {
  practiceMemorandumOgContentType,
  practiceMemorandumOgSize,
  renderPracticeMemorandumOg,
} from "@/lib/practice-memorandum-og";

export const alt = "Selected Matters from Nair & Co, New Delhi and Bahrain.";
export const size = practiceMemorandumOgSize;
export const contentType = practiceMemorandumOgContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const edition = getPracticeMemorandum(slug);
  if (!edition) notFound();
  return renderPracticeMemorandumOg(edition);
}
