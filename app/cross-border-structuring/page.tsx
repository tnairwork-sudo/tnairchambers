import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import ContactReveal from "@/components/ContactReveal";
import PageLayout from "@/components/PageLayout";
import { areaServed, faqEntities } from "@/lib/formation-seo";
import { ogImage, organizationId, siteUrl } from "@/lib/site";

const path = "/cross-border-structuring";
const pageUrl = `${siteUrl}${path}`;
const title = "Cross-border Structuring: Delaware and Luxembourg Companies | Nair & Co";
const description =
  "Delaware company formation and Luxembourg company formation from India and Southeast Asia. Structures, Indian rules, and free handbooks from Nair & Co, New Delhi.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "cross-border structuring",
    "Delaware company formation",
    "Delaware C-Corp from India",
    "Luxembourg company formation",
    "Luxembourg holding company",
    "US company incorporation Southeast Asia",
  ],
  alternates: { canonical: pageUrl },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Nair & Co",
    title,
    description,
    url: pageUrl,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage.url],
  },
};

const handbooks = [
  {
    title: "Luxembourg Handbook",
    cover: "/downloads/luxembourg-handbook-cover.webp",
    alt: "Cover of the Nair and Co Luxembourg handbook: Europe at night from orbit, with a satellite in the foreground",
    intro:
      "Setting up a Luxembourg company from India, explained: the structures, the steps, the paperwork and the Indian rules that apply. A free handbook from Nair & Co, Advocates & Consultants, New Delhi.",
    href: "/downloads/NairCo_Luxembourg_Company_Handbook.pdf",
    meta: "25 pages, PDF, 3.0 MB",
    downloadLabel: "Download the Luxembourg handbook",
  },
  {
    title: "Delaware Handbook",
    cover: "/downloads/delaware-handbook-cover.webp",
    alt: "Cover of the Nair and Co Delaware handbook: a rocket lifting off through cloud at night",
    intro:
      "Setting up a Delaware C-Corp from India, explained: incorporation, the cap table, US filings and the Indian rules that apply. A free handbook from Nair & Co, Advocates & Consultants, New Delhi.",
    href: "/downloads/NairCo_Delaware_CCorp_Handbook.pdf",
    meta: "28 pages, PDF, 3.0 MB",
    downloadLabel: "Download the Delaware handbook",
  },
] as const;

function withCorp(text: string) {
  const parts = text.split("C-Corp");
  if (parts.length === 1) return text;
  return parts.map((part, index) => (
    <span key={index}>
      {part}
      {index < parts.length - 1 ? <span className="whitespace-nowrap">C-Corp</span> : null}
    </span>
  ));
}

const faqs = [
  {
    question: "How do I set up a Delaware C-Corp from India?",
    answer:
      "Forming the company is a filing with the Delaware Division of Corporations, once a registered agent is in place. A person resident in India clears the overseas investment route with an Authorised Dealer bank before money is sent. The steps, the franchise tax and the yearly filings are set out on the Delaware company formation page, and in the Delaware handbook on this page.",
    links: [{ phrase: "Delaware company formation page", href: "/delaware-company-formation" }],
  },
  {
    question: "How do I form a Luxembourg SARL or SA?",
    answer:
      "An S.à r.l. (often called a SARL) or an SA is formed by a deed before a Luxembourg notary, then entered on the trade and companies register. Minimum capital, the holding company rules and the Indian route are set out on the Luxembourg company formation page, and in the Luxembourg handbook on this page.",
    links: [{ phrase: "Luxembourg company formation page", href: "/luxembourg-company-formation" }],
  },
  {
    question: "Can a founder in Southeast Asia use these structures?",
    answer:
      "Delaware law has no residence requirement for directors, officers or shareholders, so a founder in Singapore, Malaysia, Indonesia, Vietnam, Thailand or the Philippines can hold the shares. A Luxembourg company can also have foreign shareholders, and its tax treatment depends on decisions made in Luxembourg. Indian exchange-control rules apply to people resident in India. The Delaware company formation page and the Luxembourg company formation page set out the steps.",
    links: [
      { phrase: "Delaware company formation page", href: "/delaware-company-formation" },
      { phrase: "Luxembourg company formation page", href: "/luxembourg-company-formation" },
    ],
  },
] as const;

function LinkedAnswer({
  text,
  links,
}: {
  text: string;
  links: readonly { phrase: string; href: string }[];
}) {
  const hits = links
    .map((link) => ({ ...link, index: text.indexOf(link.phrase) }))
    .filter((hit) => hit.index >= 0)
    .sort((a, b) => a.index - b.index);
  const nodes: ReactNode[] = [];
  let cursor = 0;
  hits.forEach((hit) => {
    if (hit.index < cursor) return;
    nodes.push(text.slice(cursor, hit.index));
    nodes.push(
      <Link
        key={hit.href + hit.index}
        href={hit.href}
        className="text-parchment underline decoration-antique underline-offset-4"
      >
        {hit.phrase}
      </Link>
    );
    cursor = hit.index + hit.phrase.length;
  });
  nodes.push(text.slice(cursor));
  return <>{nodes}</>;
}

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LegalService", "ProfessionalService"],
      name: "Cross-border structuring",
      url: pageUrl,
      provider: { "@id": organizationId },
      serviceType: "Delaware and Luxembourg company formation",
      description,
      areaServed: areaServed.map((name) => ({ "@type": "Country", name })),
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressCountry: "IN",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqEntities(
        faqs.map((item) => ({ question: item.question, paragraphs: [item.answer] }))
      ),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Cross-border structuring",
          item: pageUrl,
        },
      ],
    },
  ],
};

export default function CrossBorderStructuringPage() {
  return (
    <PageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <section>
        <div className="container-site py-s7 md:py-s8">
          <div className="kicker mb-s3">
            <div className="gold-rule" />
            <span className="label">Cross-border structuring</span>
          </div>
          <h1 className="heading-display max-w-hero text-[clamp(2.6rem,6vw,5rem)] text-parchment">
            Overseas companies, from India.
          </h1>
          <p className="body-copy mt-s3 max-w-2xl text-parchment-dim">
            Setting up a company in another country, from India, turns on the structure, the paperwork and the Indian rules that still apply. The handbooks below cover a Luxembourg company and a Delaware <span className="whitespace-nowrap">C-Corp</span>.
          </p>
          <div className="mt-s5 flex flex-col gap-s2 sm:flex-row sm:flex-wrap">
            <Link href="/delaware-company-formation" className="btn-primary w-full justify-center sm:w-auto">
              Delaware company formation
            </Link>
            <Link href="/luxembourg-company-formation" className="btn-ghost w-full justify-center sm:w-auto">
              Luxembourg company formation
            </Link>
          </div>
        </div>
      </section>

      <section id="handbooks" className="scroll-mt-s7 border-t border-border bg-surface">
        <div className="container-site py-s7 md:py-s8">
          <div className="kicker mb-s5 md:mb-s6">
            <div className="gold-rule" />
            <span className="label">Handbooks</span>
          </div>
          <div className="grid grid-cols-1 gap-s6 md:grid-cols-2 md:gap-s5 lg:gap-s6">
            {handbooks.map((handbook) => (
              <article key={handbook.href} className="flex h-full flex-col">
                <div className="relative aspect-[640/905] w-full max-w-[260px]">
                  <Image
                    src={handbook.cover}
                    alt={handbook.alt}
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </div>
                <h2 className="mt-s5 font-serif text-[32px] font-light text-parchment md:text-[40px]">
                  {handbook.title}
                </h2>
                <p className="body-copy mt-s3 max-w-2xl flex-1 text-parchment-dim">
                  {withCorp(handbook.intro)}
                </p>
                <a
                  href={handbook.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={handbook.downloadLabel}
                  className="btn-primary mt-s6 w-full justify-center"
                >
                  Download the handbook
                </a>
                <p className="mt-s2 text-[12px] tracking-[0.06em] text-parchment-dim">
                  {handbook.meta}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-s6 max-w-3xl text-[12px] leading-relaxed tracking-[0.04em] text-parchment-dim">
            These handbooks are general information, not legal advice.
          </p>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="container-site py-s7 md:py-s8">
          <div className="kicker mb-s5 md:mb-s6">
            <div className="gold-rule" />
            <span className="label">Questions</span>
          </div>
          <div className="max-w-3xl">
            {faqs.map((item) => (
              <article key={item.question} className="border-t border-border py-s5 first:border-t-0 first:pt-0">
                <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-light leading-[1.15] text-parchment">
                  {item.question}
                </h2>
                <p className="body-copy mt-s3 text-parchment-dim">
                  <LinkedAnswer text={item.answer} links={item.links} />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="container-site py-s7 md:py-s8">
          <div className="kicker mb-s3">
            <div className="gold-rule" />
            <span className="label">Contact</span>
          </div>
          <ContactReveal className="w-full justify-center md:w-auto" />
        </div>
      </section>
    </PageLayout>
  );
}
