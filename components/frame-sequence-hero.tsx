"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type FrameSequenceHeroProps = {
  frames: string[];
  brandName: string;
  productName: string;
  headline: string;
  tagline: string;
  story: string;
};

type LoadedFrame = {
  image: HTMLImageElement;
  src: string;
};

export function FrameSequenceHero({
  frames,
  brandName,
  productName,
  headline,
  tagline,
  story
}: FrameSequenceHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinLayerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadingRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const loadedFramesRef = useRef<LoadedFrame[]>([]);
  const currentFrameRef = useRef(-1);
  const resizeFrameRef = useRef(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const frameCount = frames.length;
  const startOverlayFrame = Math.max(30, Math.round(frameCount * 0.15));

  const overlayRanges = useMemo(() => {
    const activeStart = startOverlayFrame / Math.max(frameCount - 1, 1);
    const remaining = Math.max(1 - activeStart, 0.2);
    const segment = remaining / 3;

    return {
      introOut: Math.min(activeStart * 0.72, 0.12),
      headline: {
        start: activeStart,
        end: activeStart + segment * 0.86
      },
      tagline: {
        start: activeStart + segment * 0.92,
        end: activeStart + segment * 1.82
      },
      story: {
        start: activeStart + segment * 1.88,
        end: Math.min(activeStart + segment * 2.92, 0.98)
      }
    };
  }, [frameCount, startOverlayFrame]);

  useEffect(() => {
    if (!frames.length) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const pinLayer = pinLayerRef.current;

    if (!canvas || !section || !pinLayer) {
      return;
    }

    const context = canvas.getContext("2d", { alpha: false });

    if (!context) {
      return;
    }

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    let mounted = true;
    let heroTimeline: gsap.core.Timeline | undefined;
    let resizeHandler: (() => void) | undefined;

    const sequenceState = { frame: 0 };

    const setCanvasSize = () => {
      const ratio = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      if (loadedFramesRef.current[0]) {
        drawFrame(currentFrameRef.current < 0 ? 0 : currentFrameRef.current);
      }
    };

    const drawFrame = (frameIndex: number) => {
      const frame = loadedFramesRef.current[frameIndex];

      if (!frame) {
        return;
      }

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const image = frame.image;
      const imageAspect = image.width / image.height;
      const viewportAspect = viewportWidth / viewportHeight;

      let drawWidth = viewportWidth;
      let drawHeight = viewportHeight;

      if (imageAspect > viewportAspect) {
        drawHeight = viewportHeight;
        drawWidth = drawHeight * imageAspect;
      } else {
        drawWidth = viewportWidth;
        drawHeight = drawWidth / imageAspect;
      }

      const offsetX = (viewportWidth - drawWidth) / 2;
      const offsetY = (viewportHeight - drawHeight) / 2;

      context.fillStyle = "#020202";
      context.fillRect(0, 0, viewportWidth, viewportHeight);
      context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
      currentFrameRef.current = frameIndex;
    };

    const createHeroAnimation = () => {
      heroTimeline?.kill();
      ScrollTrigger.getById("hero-sequence-trigger")?.kill();

      heroTimeline = gsap.timeline({
        defaults: {
          ease: "none"
        },
        scrollTrigger: {
          id: "hero-sequence-trigger",
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 2.25,
          invalidateOnRefresh: true
        }
      });

      heroTimeline.to(
        sequenceState,
        {
          frame: Math.max(frameCount - 1, 0),
          duration: 1,
          ease: "none",
          onUpdate: () => {
            drawFrame(Math.round(sequenceState.frame));
          }
        },
        0
      );

      heroTimeline
        .to(
          introRef.current,
          {
            opacity: 0,
            yPercent: -25,
            duration: Math.max(overlayRanges.introOut, 0.08)
          },
          0
        )
        .fromTo(
          headlineRef.current,
          {
            opacity: 0,
            yPercent: -24
          },
          {
            opacity: 1,
            yPercent: 0,
            duration: overlayRanges.headline.end - overlayRanges.headline.start
          },
          overlayRanges.headline.start
        )
        .to(
          headlineRef.current,
          {
            opacity: 0,
            yPercent: 18,
            duration: 0.1
          },
          overlayRanges.headline.end
        )
        .fromTo(
          taglineRef.current,
          {
            opacity: 0,
            xPercent: 18
          },
          {
            opacity: 1,
            xPercent: 0,
            duration: overlayRanges.tagline.end - overlayRanges.tagline.start
          },
          overlayRanges.tagline.start
        )
        .to(
          taglineRef.current,
          {
            opacity: 0,
            xPercent: -12,
            duration: 0.1
          },
          overlayRanges.tagline.end
        )
        .fromTo(
          storyRef.current,
          {
            opacity: 0,
            yPercent: 24
          },
          {
            opacity: 1,
            yPercent: 0,
            duration: overlayRanges.story.end - overlayRanges.story.start
          },
          overlayRanges.story.start
        )
        .to(
          storyRef.current,
          {
            opacity: 0,
            yPercent: -10,
            duration: 0.1
          },
          overlayRanges.story.end
        );

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        pin: pinLayer,
        pinSpacing: false,
        anticipatePin: 1
      });

      ScrollTrigger.refresh();
    };

    const preloadFrames = async () => {
      const loaded = await Promise.all(
        frames.map(
          (src) =>
            new Promise<LoadedFrame>((resolve, reject) => {
              const image = new Image();
              image.decoding = "async";
              image.loading = "eager";
              image.src = src;
              image.onload = () => resolve({ image, src });
              image.onerror = () => reject(new Error(`Failed to load frame: ${src}`));
            })
        )
      );

      if (!mounted) {
        return;
      }

      loadedFramesRef.current = loaded;
      setCanvasSize();
      drawFrame(0);
      setIsLoaded(true);

      gsap.to(loadingRef.current, {
        autoAlpha: 0,
        duration: 0.5,
        ease: "power2.out"
      });

      createHeroAnimation();
    };

    resizeHandler = () => {
      cancelAnimationFrame(resizeFrameRef.current);
      resizeFrameRef.current = window.requestAnimationFrame(() => {
        setCanvasSize();
        ScrollTrigger.refresh();
      });
    };

    window.addEventListener("resize", resizeHandler);
    preloadFrames().catch((error) => {
      console.error(error);
    });

    return () => {
      mounted = false;
      heroTimeline?.kill();
      window.removeEventListener("resize", resizeHandler as () => void);
      cancelAnimationFrame(resizeFrameRef.current);
      ScrollTrigger.getAll().forEach((trigger) => {
        if (
          trigger.vars.trigger === section ||
          trigger.vars.pin === pinLayer ||
          trigger.vars.id === "hero-sequence-trigger"
        ) {
          trigger.kill();
        }
      });
    };
  }, [frames, frameCount, overlayRanges]);

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      className="relative h-[340vh] sm:h-[380vh] lg:h-[400vh]"
    >
      <div ref={pinLayerRef} className="relative h-[100svh] min-h-[32rem] overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.42),rgba(0,0,0,0.18)_24%,rgba(0,0,0,0.26)_52%,rgba(0,0,0,0.78))]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(236,205,120,0.18),transparent_26%),radial-gradient(circle_at_50%_50%,rgba(0,0,0,0)_24%,rgba(0,0,0,0.58)_85%)]" />

        <div
          ref={loadingRef}
          className="absolute inset-0 z-30 flex items-center justify-center bg-black"
        >
          <div className="text-center">
            <p className="text-[0.62rem] uppercase tracking-[0.38em] text-gold-200/70 sm:text-xs sm:tracking-[0.5em]">
              Film Sequence Loading
            </p>
            <div className="mx-auto mt-4 h-px w-24 overflow-hidden bg-white/10 sm:mt-5 sm:w-28">
              <div className="h-full w-full origin-left animate-loader bg-gold-200" />
            </div>
          </div>
        </div>

        <div className="absolute inset-0 z-20">
          <div
            ref={introRef}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-4 text-center sm:px-6"
          >
            <p className="mb-3 text-[0.62rem] uppercase tracking-[0.38em] text-gold-200/80 sm:mb-4 sm:text-xs sm:tracking-[0.55em]">
              {productName}
            </p>
            <h1 className="font-display text-[clamp(2.75rem,14vw,7.5rem)] uppercase tracking-[0.14em] text-white sm:tracking-luxe">
              {brandName}
            </h1>
          </div>

          <div className="absolute inset-0 flex items-center justify-center px-3 sm:px-6">
            <div className="relative mx-auto h-full w-full max-w-6xl text-center">
              <div
                ref={headlineRef}
                className="absolute inset-x-0 bottom-[30%] flex justify-center opacity-0 sm:bottom-[22%] lg:bottom-[24%]"
              >
                <div className="relative w-full max-w-[94vw] px-4 sm:max-w-5xl sm:px-6">
                  <div className="pointer-events-none absolute inset-x-[12%] top-1/2 h-28 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,0,0,0.5),rgba(0,0,0,0.18)_48%,transparent_78%)] blur-2xl sm:h-36" />
                  <h2 className="relative mx-auto max-w-5xl text-balance font-display text-[clamp(2rem,10vw,4.5rem)] leading-[1.02] tracking-[-0.035em] text-white drop-shadow-[0_16px_42px_rgba(0,0,0,0.95)]">
                    {headline}
                  </h2>
                </div>
              </div>

              <div
                ref={taglineRef}
                className="absolute inset-x-0 bottom-[21%] flex justify-center opacity-0 sm:bottom-[15%] lg:bottom-[17%]"
              >
                <div className="relative w-full max-w-[94vw] px-4 sm:max-w-4xl sm:px-6">
                  <div className="pointer-events-none absolute inset-x-[18%] top-1/2 h-24 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,0,0,0.44),rgba(0,0,0,0.14)_52%,transparent_80%)] blur-2xl sm:h-28" />
                  <p className="relative mx-auto max-w-4xl text-pretty text-[0.95rem] font-light leading-6 tracking-[0.01em] text-white/92 drop-shadow-[0_14px_36px_rgba(0,0,0,1)] sm:text-xl sm:leading-[1.35] lg:text-2xl">
                    {tagline}
                  </p>
                </div>
              </div>

              <div
                ref={storyRef}
                className="absolute inset-x-0 bottom-[16%] flex justify-center opacity-0 sm:bottom-[12%] lg:bottom-[13%]"
              >
                <div className="relative w-full max-w-[95vw] px-4 sm:max-w-4xl sm:px-8">
                  <div className="pointer-events-none absolute inset-x-[10%] top-1/2 h-36 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,0,0,0.54),rgba(0,0,0,0.18)_50%,transparent_82%)] blur-3xl sm:h-40" />
                  <p className="relative mx-auto max-w-3xl text-pretty text-[0.82rem] leading-5 text-white/86 drop-shadow-[0_14px_40px_rgba(0,0,0,1)] sm:text-base sm:leading-7 lg:text-lg lg:leading-8">
                    {story}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center sm:bottom-10">
          <div
            className={`rounded-full border px-3 py-2 text-[0.55rem] uppercase tracking-[0.28em] transition duration-500 sm:px-4 sm:text-[10px] sm:tracking-[0.42em] ${
              isLoaded
                ? "border-gold-200/25 bg-black/25 text-gold-100/60"
                : "border-white/10 bg-black/40 text-white/45"
            }`}
          >
            Scroll to Begin
          </div>
        </div>
      </div>
    </section>
  );
}
