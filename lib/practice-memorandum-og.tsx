import { ImageResponse } from "next/og";
import type { PracticeMemorandum } from "@/lib/practice-memorandum";

export const practiceMemorandumOgSize = {
  width: 1200,
  height: 630,
};

export const practiceMemorandumOgContentType = "image/png";

export function renderPracticeMemorandumOg(
  edition: Pick<
    PracticeMemorandum,
    "title" | "monthLabel" | "masthead" | "offices"
  >
) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAF7F0",
          color: "#141619",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#8A6A3D",
            fontSize: 20,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <span>{edition.masthead}</span>
          <span>{edition.monthLabel}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              width: 72,
              height: 2,
              background: "#8A6A3D",
              marginBottom: 32,
            }}
          />
          <div
            style={{
              fontSize: 84,
              lineHeight: 1.05,
              letterSpacing: -1,
            }}
          >
            {edition.title}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          <span>Nair &amp; Co</span>
          <span style={{ color: "#8A6A3D" }}>{edition.offices}</span>
        </div>
      </div>
    ),
    practiceMemorandumOgSize
  );
}
