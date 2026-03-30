"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FrameSequenceHero } from "@/components/frame-sequence-hero";
import type { SiteContent } from "@/lib/site-content";

type CinematicLandingProps = {
  frames: string[];
  content: SiteContent;
};

export function CinematicLanding({ frames, content }: CinematicLandingProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-feature-card]", {
        scrollTrigger: {
          trigger: "#feature-section",
          start: "top 72%"
        },
        y: 56,
        scale: 0.92,
        opacity: 0,
        duration: 1.3,
        ease: "power3.out",
        stagger: 0.16
      });

      gsap.from("[data-detail-row]", {
        scrollTrigger: {
          trigger: "#details-section",
          start: "top 76%"
        },
        y: 40,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.14
      });

      gsap.from("#cta-panel", {
        scrollTrigger: {
          trigger: "#cta-section",
          start: "top 78%"
        },
        y: 48,
        scale: 0.96,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return (
    <main
      ref={pageRef}
      data-theme={theme}
      className="relative overflow-x-clip bg-black text-white selection:bg-gold-200/25 selection:text-gold-100"
    >
      <Atmosphere />
      <FrameSequenceHero
        frames={frames}
        brandName={content.brandName}
        productName={content.productName}
        headline={content.headline}
        tagline={content.tagline}
        story={content.story}
      />

      <section
        id="feature-section"
        className="relative border-t border-white/10 px-6 py-28 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.42em] text-gold-200/75">
              Signature Moments
            </p>
            <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">
              Crafted for evenings that deserve more than just dinner.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {content.features.map((feature) => (
              <article
                key={feature.title}
                data-feature-card
                className="group relative overflow-hidden rounded-[2rem] border border-gold-200/18 bg-white/5 p-8 shadow-edge backdrop-blur-2xl"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(228,188,94,0.16),transparent_42%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute left-5 top-5 h-6 w-6 border-l border-t border-gold-200/40" />
                <div className="absolute bottom-5 right-5 h-6 w-6 border-b border-r border-gold-200/40" />
                <p className="relative mb-8 text-xs uppercase tracking-[0.45em] text-gold-200/70">
                  {feature.eyebrow}
                </p>
                <h3 className="relative mb-4 font-display text-3xl text-white">
                  {feature.title}
                </h3>
                <p className="relative text-base leading-7 text-white/72">
                  {feature.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="details-section"
        className="relative px-6 py-24 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-7xl rounded-[2.25rem] border border-gold-200/14 bg-[linear-gradient(180deg,rgba(17,13,8,0.96),rgba(6,6,6,0.98))] px-6 py-8 text-white shadow-[0_30px_120px_rgba(0,0,0,0.38)] sm:px-8 lg:px-10">
          <div className="mb-8 flex items-center gap-4 border-b border-gold-200/14 pb-5">
            <span className="h-3 w-3 rounded-full bg-gold-300" />
            <p className="text-lg font-semibold tracking-[0.02em] text-white">
              Eat N Play Signature Menu
            </p>
          </div>

          <div className="mb-8 grid gap-6 lg:grid-cols-[1.1fr_2fr] lg:items-center">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.38em] text-gold-200/75">
                Eat N Play Rajahmundry
              </p>
              <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">
                Signature dishes worth ordering when the table wants something memorable.
              </h2>
            </div>

            <div className="overflow-hidden rounded-[1.75rem] border border-gold-200/16 bg-white/[0.04] shadow-[0_18px_50px_rgba(0,0,0,0.24)]">
              <img
                src={content.menuShowcaseImage}
                alt="Eat N Play signature food presentation"
                className="h-64 w-full object-cover object-center sm:h-72"
              />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {content.details.map((detail) => (
              <div
                key={detail.label}
                data-detail-row
                className="flex items-center gap-3 rounded-[1.35rem] border border-gold-200/14 bg-white/[0.045] px-3 py-3 shadow-[0_10px_22px_rgba(0,0,0,0.14)] backdrop-blur-xl"
              >
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[0.9rem] bg-black/10">
                  <img
                    src={detail.image ?? content.menuShowcaseImage}
                    alt={detail.label}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-base font-semibold leading-6 text-white">
                    {detail.label}
                  </p>
                  <p className="mb-2 line-clamp-2 text-sm leading-6 text-white/66">
                    {detail.value}
                  </p>
                  <span className="text-xl font-bold text-gold-300">{detail.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="cta-section"
        className="relative px-6 pb-24 pt-12 sm:px-8 lg:px-12 lg:pb-32"
      >
        <div
          id="cta-panel"
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] border border-gold-200/18 bg-white/[0.045] px-8 py-16 text-center shadow-glow backdrop-blur-2xl sm:px-14"
        >
          <div className="pointer-events-none absolute inset-0 bg-gold-radial opacity-70" />
          <div className="pointer-events-none absolute inset-0 bg-vignette opacity-80" />
          <div className="relative mx-auto max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.45em] text-gold-200/80">
              Final Call
            </p>
            <h2 className="font-display text-4xl leading-tight text-white sm:text-6xl">
              {content.ctaHeadline}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75">
              {content.ctaMessage}
            </p>
            <a
              href="#"
              className="group mt-10 inline-flex items-center justify-center rounded-full border border-gold-100/55 bg-gold-300 px-8 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-black transition duration-300 hover:-translate-y-0.5 hover:bg-gold-200 hover:shadow-[0_0_35px_rgba(241,212,130,0.32)]"
            >
              <span className="relative">
                {content.ctaButtonText}
                <span className="absolute -left-3 -top-2 h-2.5 w-2.5 border-l border-t border-black/35" />
                <span className="absolute -bottom-2 -right-3 h-2.5 w-2.5 border-b border-r border-black/35" />
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-white/10 px-6 pb-14 pt-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.42em] text-gold-200/72">Theme</p>
              <p className="mt-2 text-sm text-white/52">Switch between the premium dark and light presentation.</p>
            </div>
            <div className="inline-flex w-fit rounded-full border border-gold-200/18 bg-white/[0.04] p-1">
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.24em] transition ${
                  theme === "dark"
                    ? "bg-gold-300 text-black"
                    : "text-white/68 hover:text-white"
                }`}
              >
                Dark
              </button>
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.24em] transition ${
                  theme === "light"
                    ? "bg-gold-300 text-black"
                    : "text-white/68 hover:text-white"
                }`}
              >
                Light
              </button>
            </div>
          </div>

          <div className="grid gap-10 py-4 md:grid-cols-[1.2fr_0.95fr_0.95fr]">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.42em] text-gold-200/72">
                Eat N Play
              </p>
              <h3 className="font-display text-3xl leading-tight text-white sm:text-4xl">
                Premium dining and entertainment, mapped clearly for your next visit.
              </h3>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/66">
                {content.venueInfo.serviceNote}
              </p>
            </div>

            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.38em] text-gold-200/72">
                Visit Us
              </p>
              <p className="max-w-md text-base leading-7 text-white/82">{content.venueInfo.address}</p>
              <p className="mt-4 text-sm text-white/52">{content.venueInfo.region}</p>
            </div>

            <div className="md:justify-self-start">
              <p className="mb-4 text-xs uppercase tracking-[0.38em] text-gold-200/72">
                Venue Details
              </p>
              <div className="space-y-3">
                <p className="text-base leading-7 text-white/82">{content.venueInfo.hours}</p>
                <a
                  href={content.venueInfo.website}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-base leading-7 text-white/82 transition hover:text-gold-200"
                >
                  {content.venueInfo.website}
                </a>
              </div>
              <a
                href={content.venueInfo.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center rounded-full border border-gold-200/28 bg-gold-200/10 px-5 py-3 text-xs font-medium uppercase tracking-[0.24em] text-gold-100 transition hover:bg-gold-200/16"
              >
                Open in Maps
              </a>
            </div>
          </div>

          <div className="pt-8">
            <div className="flex flex-col gap-3 text-sm text-white/48 md:flex-row md:items-center md:justify-between">
              <p>{content.brandName} | {content.productName}</p>
              <p>{content.venueInfo.mapsLabel}</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Atmosphere() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(184,133,45,0.14),transparent_24%),radial-gradient(circle_at_50%_35%,rgba(236,205,120,0.08),transparent_18%)]" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-vignette opacity-90" />
      <div className="pointer-events-none fixed inset-0 z-0 opacity-60">
        {Array.from({ length: 28 }).map((_, index) => (
          <span
            key={index}
            className="absolute animate-float rounded-full bg-gold-100/40 blur-[1px]"
            style={{
              width: `${2 + (index % 3)}px`,
              height: `${2 + (index % 3)}px`,
              left: `${(index * 13) % 100}%`,
              top: `${(index * 17) % 100}%`,
              animationDelay: `${index * 0.4}s`,
              animationDuration: `${12 + (index % 5) * 3}s`
            }}
          />
        ))}
      </div>
    </>
  );
}
