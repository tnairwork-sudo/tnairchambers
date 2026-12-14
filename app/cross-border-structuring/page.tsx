import type { Metadata } from "next";
import Image from "next/image";
import ContactReveal from "@/components/ContactReveal";
import PageLayout from "@/components/PageLayout";
import { ogImage, organizationId, siteUrl } from "@/lib/site";

const path = "/cross-border-structuring";
const pageUrl = `${siteUrl}${path}`;
const title = "Cross-border Structuring | Nair & Co";
const description =
  "Setting up a Luxembourg company and a Delaware C-Corp from India: the structures, the steps, the paperwork and the Indian rules that apply. Free handbooks from Nair & Co, Advocates & Consultants, New Delhi.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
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

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Cross-border Structuring",
  url: pageUrl,
  provider: { "@id": organizationId },
  serviceType: "Cross-border company structuring",
  areaServed: "IN",
  description,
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
