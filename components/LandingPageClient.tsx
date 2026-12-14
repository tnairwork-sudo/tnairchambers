"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactReveal from "@/components/ContactReveal";

gsap.registerPlugin(ScrollTrigger);

export interface ServiceItem {
  title: string;
  body: string;
}

export interface LandingPageClientProps {
  eyebrow: string;
  heroLine1: string;
  heroEmphasis: string;
  heroBody: string;
  problemLabel?: string;
  problemHeadline: string;
  problemBody: string[];
  services: ServiceItem[];
  servicesLabel?: string;
  pullQuote: string;
  ctaEyebrow: string;
  ctaHeadline: string;
  ctaSubtext: string;
  gradientStyle?: React.CSSProperties;
  schemaJson: string;
  relatedNotes?: { href: string; label: string }[];
  companionLinks?: { href: string; label: string }[];
}

export default function LandingPageClient({
  eyebrow,
  heroLine1,
  heroEmphasis,
  heroBody,
  problemLabel = "The Problem",
  problemHeadline,
  problemBody,
  services,
  servicesLabel = "What We Handle",
  pullQuote,
  ctaEyebrow,
  ctaHeadline,
  ctaSubtext,
  gradientStyle,
  schemaJson,
  relatedNotes,
  companionLinks,
}: LandingPageClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // ── Hero entrance ──────────────────────────────────────────────
      if (!reduceMotion) {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(
          ".lp-eyebrow",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 }
        )
          .fromTo(
            ".lp-hero-line1",
            { y: 70, opacity: 0 },
            { y: 0, opacity: 1, duration: 1 },
            "-=0.4"
          )
          .fromTo(
            ".lp-hero-emphasis",
            { y: 70, opacity: 0 },
            { y: 0, opacity: 1, duration: 1 },
            "-=0.75"
          )
          .fromTo(
            ".lp-hero-body",
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 },
            "-=0.6"
          );
      }

      // ── Pain point section ─────────────────────────────────────────
      gsap.fromTo(
        ".pain-headline",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".pain-section",
            start: "top 78%",
          },
        }
      );

      gsap.fromTo(
        ".pain-body-para",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".pain-section",
            start: "top 72%",
          },
        }
      );

      // ── Services grid ──────────────────────────────────────────────
      gsap.fromTo(
        ".service-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".services-grid",
            start: "top 80%",
          },
        }
      );

      // ── Pull quote ─────────────────────────────────────────────────
      gsap.fromTo(
        ".pull-quote",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".pull-quote-section",
            start: "top 80%",
          },
        }
      );

      // ── CTA ────────────────────────────────────────────────────────
      gsap.fromTo(
        ".cta-content",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".cta-section",
            start: "top 80%",
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemaJson }}
      />

      <Nav />

      <main className="pt-16">
        {/* ── Hero ────────────────────────────────────────────────── */}
        <section className="relative flex min-h-[80vh] flex-col justify-end overflow-hidden pb-s7 md:pb-s8">
          {gradientStyle && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={gradientStyle}
            />
          )}
          <div className="container-site relative z-10">
            <div className="lp-eyebrow kicker mb-8">
              <div className="gold-rule" />
              <span className="label">{eyebrow}</span>
            </div>

            <h1 className="heading-display flow-root text-[clamp(2.6rem,6vw,5.5rem)] text-parchment mb-8 max-w-hero">
              <span className="lp-hero-line1 line-mask block">
                <span className="block leading-[1.2]">{heroLine1}</span>
              </span>
              <span className="lp-hero-emphasis line-mask block">
                <em className="block leading-[1.2] text-parchment font-light not-italic">
                  {heroEmphasis}
                </em>
              </span>
            </h1>

            <p className="lp-hero-body text-base md:text-lg text-parchment-dim leading-relaxed max-w-2xl">
              {heroBody}
            </p>
          </div>
        </section>

        <div className="container-site">
          <div className="rule" />
        </div>

        {/* ── Pain point ──────────────────────────────────────────── */}
        <section className="pain-section container-site py-s7 md:py-s8">
          <div className="grid grid-cols-1 gap-s6 md:grid-cols-2">
            <div>
              <div className="pain-headline flex flex-col gap-6">
                <div className="kicker">
                  <div className="gold-rule" />
                  <span className="label">{problemLabel}</span>
                </div>
                <h2 className="heading-section text-3xl md:text-4xl text-parchment text-balance">
                  {problemHeadline}
                </h2>
              </div>
            </div>
            <div className="space-y-s2 text-base leading-[1.65] text-parchment-dim md:pt-s6">
              {problemBody.map((para, i) => (
                <p key={i} className="pain-body-para">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </section>

        <div className="container-site">
          <div className="rule" />
        </div>

        {/* ── Services grid ────────────────────────────────────────── */}
        <section className="container-site py-s7 md:py-s8">
          <div className="kicker mb-s5 md:mb-s6">
            <div className="gold-rule" />
            <span className="label">{servicesLabel}</span>
          </div>
          <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {services.map((item) => (
              <div
                key={item.title}
                className="service-card flex flex-col gap-s3 bg-ink p-s4 transition-colors duration-300 hover:bg-surface md:p-s5"
              >
                <h3 className="font-serif text-xl font-light text-parchment">
                  {item.title}
                </h3>
                <p className="text-base leading-[1.65] text-parchment-dim">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {relatedNotes && relatedNotes.length > 0 ? (
          <section className="container-site pb-s7 md:pb-s8">
            <div className="kicker mb-8">
              <div className="gold-rule" />
              <span className="label">India Entry notes</span>
            </div>
            <p className="text-base text-parchment-dim leading-relaxed max-w-3xl mb-8">
              Informational notes on India entry sit with this page. They are not advice, and they do not invite an engagement.
            </p>
            <ul className="max-w-3xl space-y-3">
              {relatedNotes.map((note) => (
                <li key={note.href}>
                  <Link
                    href={note.href}
                    className="text-parchment underline decoration-accent underline-offset-4"
                  >
                    {note.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {companionLinks && companionLinks.length > 0 ? (
          <section className="container-site pb-s7 md:pb-s8">
            <div className="kicker mb-8">
              <div className="gold-rule" />
              <span className="label">Overseas company formation</span>
            </div>
            <ul className="max-w-3xl space-y-3">
              {companionLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-12 items-center text-parchment underline decoration-accent underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* ── Pull quote ───────────────────────────────────────────── */}
        <section className="pull-quote-section bg-surface-2 border-y border-border">
          <div className="container-site py-s6 md:py-s7">
            <blockquote className="pull-quote max-w-3xl">
              <p className="heading-section text-2xl md:text-[2rem] text-parchment font-light italic leading-[1.4] mb-8">
                &ldquo;{pullQuote}&rdquo;
              </p>
              <footer className="kicker">
                <div className="gold-rule" />
                <span className="label">Nair &amp; Co</span>
              </footer>
            </blockquote>
          </div>
        </section>

        {/* ── CTA ─────────────────────────────────────────────────── */}
        <section id="book" className="cta-section bg-surface border-t border-border">
          <div className="container-site py-s7 md:py-s8">
            <div className="cta-content max-w-2xl">
              <div className="kicker mb-8">
                <div className="gold-rule" />
                <span className="label">{ctaEyebrow}</span>
              </div>
              <h2 className="heading-section text-4xl md:text-5xl text-parchment mb-6 text-balance">
                {ctaHeadline}
              </h2>
              <p className="body-copy mb-s5 max-w-prose-tight text-parchment-dim">
                {ctaSubtext}
              </p>
              <ContactReveal className="w-full justify-center md:w-auto" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
