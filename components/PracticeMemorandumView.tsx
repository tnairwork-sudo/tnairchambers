import Image from "next/image";
import Link from "next/link";
import {
  formatMemorandumPage,
  memorandumCanonicalPath,
  memorandumJsonLd,
  memorandumPageCount,
  type PracticeMemorandum,
} from "@/lib/practice-memorandum";

const rule = "h-px bg-[#E0D5C4]";
const meta =
  "font-sans text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#8A6A3D] sm:text-xs sm:tracking-[0.2em]";

function Lockup({
  className,
  priority = false,
}: {
  className: string;
  priority?: boolean;
}) {
  return (
    <div className={className}>
      <Image
        src="/nairco-logo-deep.svg"
        alt="Nair & Co, Advocates and Consultants"
        width={3279}
        height={1117}
        priority={priority}
        unoptimized
        className="h-auto w-full"
      />
    </div>
  );
}

function Plate({
  children,
  id,
  labelledBy,
}: {
  children: React.ReactNode;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className="scroll-mt-24 border border-[#E0D5C4] bg-[#FAF7F0] px-4 py-5 sm:px-s5 sm:py-s5 md:px-s6 md:py-s6"
    >
      {children}
    </section>
  );
}

function PlateHeader({ kicker, meta: aside }: { kicker: string; meta: string }) {
  return (
    <header>
      <div className="flex items-start justify-between gap-3">
        <p className={`${meta} min-w-0`}>{kicker}</p>
        <p className={`${meta} shrink-0 text-right`}>{aside}</p>
      </div>
      <div className={`${rule} mt-s3`} />
    </header>
  );
}

function PageMark({ page, total }: { page: number; total: number }) {
  return <p className={`${meta} shrink-0`}>{formatMemorandumPage(page, total)}</p>;
}

const prose =
  "font-sans text-lg leading-[1.7] text-[#141619] md:text-[1.25rem] md:leading-[1.65]";

export default function PracticeMemorandumView({
  edition,
  editions,
}: {
  edition: PracticeMemorandum;
  editions: readonly PracticeMemorandum[];
}) {
  const total = memorandumPageCount(edition);
  const titleId = `${edition.slug}-title`;

  return (
    <div className="mx-auto w-full max-w-[820px] px-3 pb-s7 pt-s5 sm:px-s3 md:pt-s6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(memorandumJsonLd(edition)),
        }}
      />

      <nav aria-label="Editions">
        <p className={meta}>Editions</p>
        <ul className="mt-s3 flex flex-col gap-s2">
          {editions.map((item) => {
            const current = item.slug === edition.slug;
            return (
              <li key={item.slug}>
                <Link
                  href={memorandumCanonicalPath(item)}
                  aria-current={current ? "page" : undefined}
                  className={`flex min-h-14 w-full items-center justify-between gap-s3 border px-4 py-3 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6A3D] sm:max-w-md ${
                    current
                      ? "border-[#8A6A3D]"
                      : "border-[#E0D5C4] hover:border-[#8A6A3D]"
                  }`}
                >
                  <span>
                    <span className="block font-serif text-2xl font-medium leading-none text-[#141619]">
                      {item.monthLabel}
                    </span>
                    <span className={`${meta} mt-2 block`}>{item.quarterLabel}</span>
                  </span>
                  {current ? <span className={meta}>Current</span> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-s6 flex flex-col gap-s4 md:mt-s7 md:gap-s5">
        <Plate labelledBy={titleId}>
          <PlateHeader kicker={edition.masthead} meta={edition.monthLabel} />
          <div className="mt-s7 md:mt-s8">
            <Lockup className="w-52 sm:w-60 md:w-64" priority />
          </div>
          <div className="mt-s4 h-px w-12 bg-[#8A6A3D]" aria-hidden="true" />
          <h1
            id={titleId}
            className="mt-s4 font-serif text-[2.5rem] font-medium leading-[1.08] tracking-[-0.02em] text-[#141619] sm:text-6xl md:mt-s5 md:text-[4rem]"
          >
            {edition.title}
          </h1>
          <p className={`mt-s3 max-w-[32rem] md:mt-s4 ${prose}`}>
            {edition.deck}
          </p>
          <div className={`${rule} mt-s7 md:mt-s8`} />
          <div className="mt-s4 flex items-baseline justify-between gap-s3">
            <p className={meta}>{edition.offices}</p>
            <PageMark page={1} total={total} />
          </div>
        </Plate>

        {edition.sections.map((section, index) => {
          const headingId = `${edition.slug}-${section.id}`;
          return (
            <Plate key={section.id} id={section.id} labelledBy={headingId}>
              <PlateHeader kicker={section.kicker} meta={edition.monthLabel} />
              <p className={`${meta} mt-s6 md:mt-s7`}>Client: {section.client}</p>
              <h2
                id={headingId}
                className="mt-s3 max-w-[18em] text-balance font-serif text-[2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#141619] sm:text-[2.45rem] md:mt-s4 md:text-[2.85rem] md:leading-[1.08]"
              >
                {section.title}
              </h2>
              <div className="mt-s5 border-l-2 border-[#8A6A3D] pl-4 sm:pl-s3 md:mt-s6 md:pl-s4">
                <p className={meta}>The issue</p>
                <p className={`mt-s2 max-w-[38rem] ${prose}`}>{section.issue}</p>
                <p className={`${meta} mt-s4 md:mt-s5`}>Our role</p>
                <p className={`mt-s2 max-w-[38rem] ${prose}`}>{section.role}</p>
              </div>
              <div className={`${rule} mt-s6 md:mt-s8`} />
              <div className="mt-s4 flex items-end justify-between gap-s3">
                <Lockup className="w-32 sm:w-36" />
                <PageMark page={index + 2} total={total} />
              </div>
            </Plate>
          );
        })}

        <Plate labelledBy={`${edition.slug}-close`}>
          <PlateHeader
            kicker={edition.masthead}
            meta={formatMemorandumPage(total, total)}
          />
          <div className="flex flex-col items-center px-s2 py-s7 text-center md:py-s8">
            <Lockup className="w-60 sm:w-72 md:w-80" />
            <div className="mt-s5 h-px w-12 bg-[#8A6A3D]" aria-hidden="true" />
            <p
              id={`${edition.slug}-close`}
              className="mt-s5 font-sans text-xs font-medium uppercase tracking-[0.22em] text-[#141619]"
            >
              {edition.offices}
            </p>
            <Link
              href="/"
              className="mt-s2 inline-flex min-h-12 items-center font-sans text-lg text-[#8A6A3D] underline decoration-[#8A6A3D]/40 underline-offset-[6px] transition-colors duration-200 hover:decoration-[#8A6A3D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6A3D]"
            >
              {edition.siteLabel}
            </Link>
          </div>
          <div className={`${rule} mt-s2`} />
          <p className="mx-auto mt-s5 max-w-[36rem] text-center font-serif text-base italic leading-relaxed text-[#3E3A36] md:text-lg">
            {edition.disclaimer}
          </p>
        </Plate>
      </div>
    </div>
  );
}
