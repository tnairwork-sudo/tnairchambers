import type { Metadata } from "next";
import { ogImage, organizationId, siteUrl } from "@/lib/site";

/** Handbook edition date. Also the lastmod for these pages and the PDFs. */
export const formationPublished = new Date("2026-12-14T00:00:00.000Z");

export const handbookPdfs = [
  "/downloads/NairCo_Delaware_CCorp_Handbook.pdf",
  "/downloads/NairCo_Luxembourg_Company_Handbook.pdf",
  "/downloads/NairCo_SCOMET_Handbook.pdf",
] as const;

export const areaServed = [
  "India",
  "Singapore",
  "Malaysia",
  "Indonesia",
  "Vietnam",
  "Thailand",
  "Philippines",
  "United Arab Emirates",
  "Bahrain",
  "United Kingdom",
  "United States",
] as const;

const numberWords = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
  "twenty",
];

export function questionCountLine(count: number) {
  const word = numberWords[count] ?? String(count);
  return `This page answers ${word} questions.`;
}

const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;

export function plainFromLinks(text: string) {
  return text.replace(linkPattern, "$1");
}

export type FormationBlock = {
  question: string;
  level: "h2" | "h3";
  paragraphs: string[];
};

export type FormationPageData = {
  path: string;
  kicker: string;
  heading: string;
  metaTitle: string;
  description: string;
  keywords: string[];
  serviceName: string;
  serviceType: string;
  lede: string[];
  blocks: FormationBlock[];
  handbook: {
    href: string;
    title: string;
    meta: string;
    cover: string;
    alt: string;
    downloadLabel: string;
  };
  related: { href: string; label: string }[];
};

export function formationPageUrl(path: string) {
  return `${siteUrl}${path}`;
}

const robots: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export function formationMetadata(data: FormationPageData): Metadata {
  const url = formationPageUrl(data.path);
  return {
    title: { absolute: data.metaTitle },
    description: data.description,
    keywords: [...data.keywords],
    alternates: { canonical: url },
    robots,
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Nair & Co",
      title: data.metaTitle,
      description: data.description,
      url,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: data.metaTitle,
      description: data.description,
      images: [ogImage.url],
    },
  };
}

function countryNodes() {
  return areaServed.map((name) => ({ "@type": "Country", name }));
}

export function faqEntities(blocks: { question: string; paragraphs: string[] }[]) {
  return blocks.map((block) => ({
    "@type": "Question",
    name: block.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: block.paragraphs.map(plainFromLinks).join(" "),
    },
  }));
}

export function formationJsonLd(data: FormationPageData) {
  const url = formationPageUrl(data.path);
  const description = data.description;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LegalService", "ProfessionalService"],
        name: data.serviceName,
        url,
        provider: { "@id": organizationId },
        serviceType: data.serviceType,
        description,
        areaServed: countryNodes(),
        address: {
          "@type": "PostalAddress",
          addressLocality: "New Delhi",
          addressCountry: "IN",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqEntities(data.blocks),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Cross-border structuring",
            item: `${siteUrl}/cross-border-structuring`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: data.heading.replace(/\.$/, ""),
            item: url,
          },
        ],
      },
    ],
  };
}
