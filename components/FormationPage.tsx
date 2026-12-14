import Image from "next/image";
import Link from "next/link";
import ContactReveal from "@/components/ContactReveal";
import InlineLinks from "@/components/InlineLinks";
import PageLayout from "@/components/PageLayout";
import {
  formationJsonLd,
  questionCountLine,
  type FormationPageData,
} from "@/lib/formation-seo";

function headingId(question: string) {
  return question
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function FormationPage({ data }: { data: FormationPageData }) {
  const schema = formationJsonLd(data);
  const countLine = questionCountLine(data.blocks.length);

  return (
    <PageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <section>
        <div className="container-site py-s7 md:py-s8">
          <nav aria-label="Breadcrumb" className="mb-s4">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] tracking-[0.06em] text-parchment-dim">
              <li>
                <Link href="/" className="underline decoration-antique underline-offset-4">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/cross-border-structuring"
                  className="underline decoration-antique underline-offset-4"
                >
                  Cross-border structuring
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>{data.heading.replace(/\.$/, "")}</li>
            </ol>
          </nav>
          <div className="kicker mb-s3">
            <div className="gold-rule" />
            <span className="label">{data.kicker}</span>
          </div>
          <h1 className="heading-display max-w-hero text-[clamp(2.6rem,6vw,5rem)] text-parchment">
            {data.heading}
          </h1>
          <p className="body-copy mt-s3 max-w-2xl text-parchment">
            {countLine}
          </p>
          {data.lede.map((paragraph) => (
            <p
              key={paragraph.slice(0, 48)}
              className="body-copy mt-s3 max-w-2xl text-parchment-dim"
            >
              <InlineLinks text={paragraph} />
            </p>
          ))}
          <div className="mt-s5 flex flex-col gap-s2 sm:flex-row sm:flex-wrap">
            <a
              href={data.handbook.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={data.handbook.downloadLabel}
              className="btn-primary w-full justify-center sm:w-auto"
            >
              Download the handbook
            </a>
            <Link
              href="/cross-border-structuring"
              className="btn-ghost w-full justify-center sm:w-auto"
            >
              Cross-border structuring
            </Link>
          </div>
          <ul className="mt-s3 max-w-2xl space-y-2">
            {data.related.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-12 items-center text-base text-parchment underline decoration-antique underline-offset-4"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="container-site py-s7 md:py-s8">
          <div className="kicker mb-s5 md:mb-s6">
            <div className="gold-rule" />
            <span className="label">Questions</span>
          </div>
          <div className="max-w-3xl">
            {data.blocks.map((block, index) => {
              const id = headingId(block.question);
              const Heading = block.level === "h3" ? "h3" : "h2";
              const previous = data.blocks[index - 1];
              const startsGroup = block.level === "h2" && index > 0;
              const headingClass =
                block.level === "h3"
                  ? "font-serif text-[clamp(1.45rem,2.4vw,1.9rem)] font-light leading-[1.2] text-parchment"
                  : "font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-light leading-[1.15] text-parchment";
              return (
                <article
                  key={id}
                  className={
                    startsGroup
                      ? "mt-s5 border-t border-border pt-s5"
                      : block.level === "h3"
                        ? "mt-s5"
                        : previous
                          ? "mt-s5"
                          : ""
                  }
                >
                  <Heading id={id} className={`${headingClass} scroll-mt-24`}>
                    <InlineLinks text={block.question} />
                  </Heading>
                  {block.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 64)}
                      className="body-copy mt-s3 text-parchment-dim"
                    >
                      <InlineLinks text={paragraph} />
                    </p>
                  ))}
                </article>
              );
            })}
          </div>
          <p className="mt-s6 max-w-3xl text-[12px] leading-relaxed tracking-[0.04em] text-parchment-dim">
            General information, current as of 14 December 2026. Not legal or tax advice.
          </p>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="container-site py-s7 md:py-s8">
          <div className="kicker mb-s5">
            <div className="gold-rule" />
            <span className="label">Handbook</span>
          </div>
          <article className="flex max-w-xl flex-col">
            <div className="relative aspect-[640/905] w-full max-w-[260px]">
              <Image
                src={data.handbook.cover}
                alt={data.handbook.alt}
                fill
                sizes="260px"
                className="object-cover"
              />
            </div>
            <h2 className="mt-s5 font-serif text-[32px] font-light text-parchment md:text-[40px]">
              {data.handbook.title}
            </h2>
            <a
              href={data.handbook.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={data.handbook.downloadLabel}
              className="btn-primary mt-s5 w-full justify-center sm:w-auto sm:self-start"
            >
              Download the handbook
            </a>
            <p className="mt-s2 text-[12px] tracking-[0.06em] text-parchment-dim">
              {data.handbook.meta}
            </p>
            <p className="mt-s3 text-[12px] leading-relaxed tracking-[0.04em] text-parchment-dim">
              The handbook is general information, not legal advice. Both handbooks are on the{" "}
              <Link
                href="/cross-border-structuring#handbooks"
                className="text-parchment underline decoration-antique underline-offset-4"
              >
                cross-border structuring
              </Link>{" "}
              page.
            </p>
          </article>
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
