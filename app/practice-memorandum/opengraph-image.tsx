import { getLatestPracticeMemorandum } from "@/lib/practice-memorandum";
import {
  practiceMemorandumOgContentType,
  practiceMemorandumOgSize,
  renderPracticeMemorandumOg,
} from "@/lib/practice-memorandum-og";

export const alt = "Selected Matters, December 2026. Nair & Co, New Delhi and Bahrain.";
export const size = practiceMemorandumOgSize;
export const contentType = practiceMemorandumOgContentType;

export default function Image() {
  return renderPracticeMemorandumOg(getLatestPracticeMemorandum());
}
