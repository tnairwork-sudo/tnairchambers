import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";

/**
 * Monthly Selected Matters for nairandco.in.
 *
 * Add the next edition by appending one object to `memoranda`.
 * Each section is one matter record: client, the issue, and our role.
 * /practice-memorandum shows the entry with the latest publishedOn.
 * /practice-memorandum/[slug] keeps that edition after a newer one is added.
 * Leave an edition out of this file until its copy is ready to publish.
 */

export const practiceMemorandumPath = "/practice-memorandum";

export type PracticeMemorandumSection = {
  id: string;
  /** Running head, for example "Matter 01 · Export Controls". */
  kicker: string;
  client: string;
  title: string;
  issue: string;
  role: string;
};

export type PracticeMemorandum = {
  slug: string;
  /** ISO date. The latest date is the edition at /practice-memorandum. */
  publishedOn: string;
  /** Visible month, for example "December 2026". */
  monthLabel: string;
  /** Archive line, for example "Fourth quarter". */
  quarterLabel: string;
  masthead: string;
  title: string;
  deck: string;
  offices: string;
  siteLabel: string;
  disclaimer: string;
  sections: readonly PracticeMemorandumSection[];
};

const memoranda: readonly PracticeMemorandum[] = [
  {
    slug: "december-2026",
    publishedOn: "2026-12-01",
    monthLabel: "December 2026",
    quarterLabel: "Fourth quarter",
    masthead: "Selected Matters",
    title: "Selected Matters",
    deck: "Recent mandates handled by our New Delhi and Bahrain desks, explained plainly.",
    offices: "New Delhi · Bahrain",
    siteLabel: "nairandco.in",
    disclaimer:
      "Published for general information only. Client identities and confidential particulars remain private.",
    sections: [
      {
        id: "export-controls",
        kicker: "Matter 01 · Export Controls",
        client: "Indian aerospace manufacturer (confidential)",
        title: "Clearing rocket steering parts for export",
        issue:
          "Sensitive flight hardware like thrust vector controls cannot leave India until government reviewers approve both the part and the buyer.",
        role: "We advised on SCOMET classification and lined up the technical papers with the buyer's end-use declarations so the shipment could clear government review.",
      },
      {
        id: "trade-banking",
        kicker: "Matter 02 · Trade & Banking",
        client: "Indian defence exporter (confidential)",
        title: "Unblocking cross-border export payments",
        issue:
          "Shipments moved through Europe and the Gulf and cleared customs, but bank compliance checks held up the incoming payment.",
        role: "We aligned the SCOMET classification, transit-trade rules, and India's October 2026 FEMA rules with the bank so the funds could be released.",
      },
      {
        id: "raising-capital",
        kicker: "Matter 03 · Raising Capital",
        client: "Defence, cybersecurity & cross-border companies",
        title: "Bringing foreign capital into regulated businesses",
        issue:
          "Standard startup contracts break when foreign investors put money into Indian defence, cybersecurity, pharma, or education businesses.",
        role: "We structured investor terms around ownership caps, government approval timelines, and clear IP ownership before deal pricing was locked.",
      },
      {
        id: "ownership-control",
        kicker: "Matter 04 · Ownership & Control",
        client: "Deep-tech, mechanical engineering & healthcare",
        title: "Protecting IP, exits, and hospital takeovers",
        issue:
          "Indian courts rarely enforce non-compete clauses after a senior leader leaves, and society-run hospitals cannot be bought like ordinary companies.",
        role: "We structured clean IP ownership and settlement terms on a senior aerospace exit, advised an expanding mechanical engineer on governance and IP, and guided investors taking over a society-run hospital in Delhi.",
      },
      {
        id: "disputes-reputation",
        kicker: "Matter 05 · Disputes & Reputation",
        client: "Senior media principal & corporate litigants",
        title: "Stopping reputational damage early",
        issue:
          "False stories online and urgent commercial disputes can cause lasting harm if the opening legal record is weak.",
        role: "Alongside urgent High Court filings and appeals, we drafted and issued formal defamation and privacy notices to multiple publishers under India's IT Rules to contain the damage early.",
      },
    ],
  },
];

const forbiddenCopy = ["\u2014", "Dubai", "Supreme Court of India"];

function assertEditionCopy(edition: PracticeMemorandum) {
  const blob = JSON.stringify(edition);
  for (const term of forbiddenCopy) {
    if (blob.includes(term)) {
      throw new Error(
        `Practice memorandum ${edition.slug} contains forbidden text: ${term}`
      );
    }
  }
}

for (const edition of memoranda) {
  assertEditionCopy(edition);
}

export function listPracticeMemoranda(): PracticeMemorandum[] {
  return [...memoranda].sort((a, b) =>
    a.publishedOn < b.publishedOn ? 1 : a.publishedOn > b.publishedOn ? -1 : 0
  );
}

export function getLatestPracticeMemorandum(): PracticeMemorandum {
  const latest = listPracticeMemoranda()[0];
  if (!latest) {
    throw new Error("No practice memorandum editions are published.");
  }
  return latest;
}

export function getPracticeMemorandum(
  slug: string
): PracticeMemorandum | undefined {
  return listPracticeMemoranda().find((edition) => edition.slug === slug);
}

export function memorandumPageCount(edition: PracticeMemorandum): number {
  return edition.sections.length + 2;
}

export function formatMemorandumPage(page: number, total: number): string {
  const width = 2;
  return `${String(page).padStart(width, "0")} / ${String(total).padStart(width, "0")}`;
}

/** Stable public URL. The latest edition lives at /practice-memorandum. */
export function memorandumCanonicalPath(edition: PracticeMemorandum): string {
  const latest = getLatestPracticeMemorandum();
  if (edition.slug === latest.slug) return practiceMemorandumPath;
  return `${practiceMemorandumPath}/${edition.slug}`;
}

export function memorandumPermalink(edition: PracticeMemorandum): string {
  return `${practiceMemorandumPath}/${edition.slug}`;
}

export function memorandumDescription(edition: PracticeMemorandum): string {
  return `${edition.monthLabel}. ${edition.deck}`;
}

export function memorandumMetadata(edition: PracticeMemorandum): Metadata {
  const path = memorandumCanonicalPath(edition);
  const url = `${siteUrl}${path}`;
  const title = `${edition.title}, ${edition.monthLabel}`;
  const description = memorandumDescription(edition);

  return {
    title,
    description,
    keywords: [
      "Nair & Co",
      "Selected Matters",
      edition.title,
      edition.monthLabel,
      edition.quarterLabel,
      "New Delhi",
      "Bahrain",
      "Export controls",
      "SCOMET",
      "FEMA",
      "Cross-border trade",
    ],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: "Nair & Co",
      title: `${title} | Nair & Co`,
      description,
      url,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Nair & Co`,
      description,
    },
    robots: { index: true, follow: true },
  };
}

export function memorandumJsonLd(edition: PracticeMemorandum) {
  const url = `${siteUrl}${memorandumCanonicalPath(edition)}`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: edition.title,
    alternativeHeadline: `${edition.masthead}, ${edition.monthLabel}`,
    description: edition.deck,
    datePublished: edition.publishedOn,
    inLanguage: "en-GB",
    url,
    mainEntityOfPage: url,
    isAccessibleForFree: true,
    author: {
      "@type": "Organization",
      name: "Nair & Co",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Nair & Co",
      url: siteUrl,
    },
  };
}
