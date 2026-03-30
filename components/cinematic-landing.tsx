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
        className="relative border-t border-white/10 px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-3xl sm:mb-14">
            <p className="mb-3 text-[0.62rem] uppercase tracking-[0.3em] text-gold-200/75 sm:mb-4 sm:text-xs sm:tracking-[0.42em]">
              Signature Moments
            </p>
            <h2 className="font-display text-[clamp(2rem,7vw,3.75rem)] leading-[1.05] text-white">
              Crafted for evenings that deserve more than just dinner.
            </h2>
          </div>

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
            {content.features.map((feature) => (
              <article
                key={feature.title}
                data-feature-card
                className="group relative overflow-hidden rounded-[1.6rem] border border-gold-200/18 bg-white/5 p-6 shadow-edge backdrop-blur-2xl sm:rounded-[2rem] sm:p-8"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(228,188,94,0.16),transparent_42%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute left-4 top-4 h-5 w-5 border-l border-t border-gold-200/40 sm:left-5 sm:top-5 sm:h-6 sm:w-6" />
                <div className="absolute bottom-4 right-4 h-5 w-5 border-b border-r border-gold-200/40 sm:bottom-5 sm:right-5 sm:h-6 sm:w-6" />
                <p className="relative mb-6 text-[0.62rem] uppercase tracking-[0.34em] text-gold-200/70 sm:mb-8 sm:text-xs sm:tracking-[0.45em]">
                  {feature.eyebrow}
                </p>
                <h3 className="relative mb-3 font-display text-2xl text-white sm:mb-4 sm:text-3xl">
                  {feature.title}
                </h3>
                <p className="relative text-[0.95rem] leading-7 text-white/72 sm:text-base">
                  {feature.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="details-section"
        className="relative px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-7xl rounded-[1.75rem] border border-gold-200/14 bg-[linear-gradient(180deg,rgba(17,13,8,0.96),rgba(6,6,6,0.98))] px-4 py-6 text-white shadow-[0_30px_120px_rgba(0,0,0,0.38)] sm:rounded-[2.25rem] sm:px-8 sm:py-8 lg:px-10">
          <div className="mb-6 flex items-center gap-3 border-b border-gold-200/14 pb-4 sm:mb-8 sm:gap-4 sm:pb-5">
            <span className="h-3 w-3 rounded-full bg-gold-300" />
            <p className="text-base font-semibold tracking-[0.02em] text-white sm:text-lg">
              Eat N Play Signature Menu
            </p>
          </div>

          <div className="mb-6 grid gap-6 sm:mb-8 lg:grid-cols-[1.1fr_2fr] lg:items-center">
            <div>
              <p className="mb-3 text-[0.62rem] uppercase tracking-[0.3em] text-gold-200/75 sm:text-xs sm:tracking-[0.38em]">
                Eat N Play Rajahmundry
              </p>
              <h2 className="font-display text-[clamp(2rem,7vw,3.5rem)] leading-[1.06] text-white">
                Signature dishes worth ordering when the table wants something memorable.
              </h2>
            </div>

            <div className="overflow-hidden rounded-[1.3rem] border border-gold-200/16 bg-white/[0.04] shadow-[0_18px_50px_rgba(0,0,0,0.24)] sm:rounded-[1.75rem]">
              <img
                src={content.menuShowcaseImage}
                alt="Eat N Play signature food presentation"
                className="h-52 w-full object-cover object-center sm:h-64 lg:h-72"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
            {content.details.map((detail) => (
              <div
                key={detail.label}
                data-detail-row
                className="grid grid-cols-[72px_minmax(0,1fr)] items-start gap-3 rounded-[1.1rem] border border-gold-200/14 bg-white/[0.045] px-3 py-3 shadow-[0_10px_22px_rgba(0,0,0,0.14)] backdrop-blur-xl sm:grid-cols-[88px_minmax(0,1fr)] sm:items-center sm:gap-4 sm:rounded-[1.35rem] sm:px-4 sm:py-4"
              >
                <div className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[0.85rem] bg-black/10 sm:h-[88px] sm:w-[88px] sm:rounded-[0.9rem]">
                  <img
                    src={detail.image ?? content.menuShowcaseImage}
                    alt={detail.label}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-[0.95rem] font-semibold leading-6 text-white sm:text-base">
                    {detail.label}
                  </p>
                  <p className="mb-2 line-clamp-3 text-sm leading-5 text-white/66 sm:line-clamp-2 sm:leading-6">
                    {detail.value}
                  </p>
                  <span className="text-lg font-bold text-gold-300 sm:text-xl">{detail.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="cta-section"
        className="relative px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12 lg:px-12 lg:pb-32"
      >
        <div
          id="cta-panel"
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[1.8rem] border border-gold-200/18 bg-white/[0.045] px-5 py-10 text-center shadow-glow backdrop-blur-2xl sm:rounded-[2.25rem] sm:px-10 sm:py-14 lg:rounded-[2.5rem] lg:px-14 lg:py-16"
        >
          <div className="pointer-events-none absolute inset-0 bg-gold-radial opacity-70" />
          <div className="pointer-events-none absolute inset-0 bg-vignette opacity-80" />
          <div className="relative mx-auto max-w-3xl">
            <p className="mb-3 text-[0.62rem] uppercase tracking-[0.3em] text-gold-200/80 sm:mb-4 sm:text-xs sm:tracking-[0.45em]">
              Final Call
            </p>
            <h2 className="font-display text-[clamp(2rem,8vw,4.5rem)] leading-[1.04] text-white">
              {content.ctaHeadline}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/75 sm:mt-6 sm:text-lg sm:leading-8">
              {content.ctaMessage}
            </p>
            <a
              href="#"
              className="group mt-8 inline-flex w-full items-center justify-center rounded-full border border-gold-100/55 bg-gold-300 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-black transition duration-300 hover:-translate-y-0.5 hover:bg-gold-200 hover:shadow-[0_0_35px_rgba(241,212,130,0.32)] sm:mt-10 sm:w-auto sm:px-8 sm:py-4 sm:text-sm sm:tracking-[0.24em]"
            >
              <span className="relative">
                {content.ctaButtonText}
                <span className="absolute -left-2 -top-1.5 h-2 w-2 border-l border-t border-black/35 sm:-left-3 sm:-top-2 sm:h-2.5 sm:w-2.5" />
                <span className="absolute -bottom-1.5 -right-2 h-2 w-2 border-b border-r border-black/35 sm:-bottom-2 sm:-right-3 sm:h-2.5 sm:w-2.5" />
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-white/10 px-4 pb-12 pt-6 sm:px-6 sm:pb-14 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.3em] text-gold-200/72 sm:text-xs sm:tracking-[0.42em]">Theme</p>
              <p className="mt-2 max-w-lg text-sm leading-6 text-white/52">
                Switch between the premium dark and light presentation.
              </p>
            </div>
            <div className="inline-flex w-full max-w-xs rounded-full border border-gold-200/18 bg-white/[0.04] p-1 sm:w-fit sm:max-w-none">
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`flex-1 rounded-full px-3 py-2 text-[0.65rem] font-medium uppercase tracking-[0.18em] transition sm:flex-none sm:px-4 sm:text-xs sm:tracking-[0.24em] ${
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
                className={`flex-1 rounded-full px-3 py-2 text-[0.65rem] font-medium uppercase tracking-[0.18em] transition sm:flex-none sm:px-4 sm:text-xs sm:tracking-[0.24em] ${
                  theme === "light"
                    ? "bg-gold-300 text-black"
                    : "text-white/68 hover:text-white"
                }`}
              >
                Light
              </button>
            </div>
          </div>

          <div className="grid gap-8 py-4 sm:gap-10 md:grid-cols-[1.2fr_0.95fr_0.95fr]">
            <div>
              <p className="mb-4 text-[0.62rem] uppercase tracking-[0.3em] text-gold-200/72 sm:text-xs sm:tracking-[0.42em]">
                Eat N Play
              </p>
              <h3 className="font-display text-[clamp(1.8rem,7vw,2.5rem)] leading-[1.08] text-white">
                Premium dining and entertainment, mapped clearly for your next visit.
              </h3>
              <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-white/66 sm:text-base">
                {content.venueInfo.serviceNote}
              </p>
            </div>

            <div>
              <p className="mb-4 text-[0.62rem] uppercase tracking-[0.3em] text-gold-200/72 sm:text-xs sm:tracking-[0.38em]">
                Visit Us
              </p>
              <p className="max-w-md break-words text-[0.95rem] leading-7 text-white/82 sm:text-base">
                {content.venueInfo.address}
              </p>
              <p className="mt-4 text-sm text-white/52">{content.venueInfo.region}</p>
            </div>

            <div className="md:justify-self-start">
              <p className="mb-4 text-[0.62rem] uppercase tracking-[0.3em] text-gold-200/72 sm:text-xs sm:tracking-[0.38em]">
                Venue Details
              </p>
              <div className="space-y-3">
                <p className="text-base leading-7 text-white/82">{content.venueInfo.hours}</p>
                <a
                  href={content.venueInfo.website}
                  target="_blank"
                  rel="noreferrer"
                  className="block break-all text-base leading-7 text-white/82 transition hover:text-gold-200"
                >
                  {content.venueInfo.website}
                </a>
              </div>
              <a
                href={content.venueInfo.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-gold-200/28 bg-gold-200/10 px-5 py-3 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-gold-100 transition hover:bg-gold-200/16 sm:w-auto sm:text-xs sm:tracking-[0.24em]"
              >
                Open in Maps
              </a>
            </div>
          </div>

          <div className="pt-8">
            <div className="flex flex-col gap-3 text-center text-sm text-white/48 sm:text-left md:flex-row md:items-center md:justify-between">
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
