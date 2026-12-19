"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { HeroMedia } from "./HeroMedia";
import { Spotlight } from "./ui/Spotlight";
import { useDesktopEffects } from "@/lib/useDesktopEffects";

const headline = "Pedal against Drugs";

function StaticHeadline() {
  return (
    <span
      className="relative block w-full max-w-[879.56px]"
      style={{ containerType: "inline-size", aspectRatio: "879.56 / 140.61" }}
    >
      <span
        className="absolute inset-0 flex items-center whitespace-nowrap leading-none"
        style={{ fontSize: "10cqw", fontWeight: 700, letterSpacing: "-0.034em" }}
      >
        {headline}
      </span>
    </span>
  );
}

const StrokeText = dynamic(() => import("./ui/StrokeText"), {
  ssr: false,
  loading: StaticHeadline,
});

interface HeroStageProps {
  children: ReactNode;
}

/**
 * Coordinates the desktop hero sequence: GridScan background + StrokeText
 * headline animation first, then loads and fades in the hero background video
 * once the headline animation completes.
 */
export function HeroStage({ children }: HeroStageProps) {
  const enabled = useDesktopEffects();
  const [headlineDone, setHeadlineDone] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  const handleHeadlineComplete = useCallback(() => {
    setHeadlineDone(true);
  }, []);

  const handleVideoPlaying = useCallback(() => {
    setVideoPlaying(true);
  }, []);

  useEffect(() => {
    if (!enabled || headlineDone) return;
    const fallback = window.setTimeout(() => {
      setHeadlineDone(true);
    }, 4500);
    return () => window.clearTimeout(fallback);
  }, [enabled, headlineDone]);

  return (
    <>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {enabled && (
          <HeroMedia
            readyForVideo={headlineDone}
            onVideoPlaying={handleVideoPlaying}
          />
        )}
        <div
          className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-[1200ms] motion-safe:ease-in-out ${
            !enabled || videoPlaying
              ? "opacity-100"
              : "opacity-100 motion-safe:lg:opacity-25"
          }`}
          style={{
            background:
              "radial-gradient(ellipse at 82% 14%, color-mix(in srgb, var(--brand-primary) 14%, transparent) 0%, transparent 43%), linear-gradient(125deg, rgba(251, 253, 251, 0.97) 0%, color-mix(in srgb, var(--brand-off-white) 88%, transparent) 48%, color-mix(in srgb, var(--brand-soft-mint) 62%, transparent) 100%)",
          }}
        />
      </div>

      <Spotlight className="right-[-5rem] top-[-7rem] z-[1] hidden size-80 sm:block sm:right-[5%] sm:top-[-8rem] sm:size-[34rem]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 py-10 sm:px-10 sm:py-16 md:px-12 lg:px-16">
        <div className="mb-6 flex w-full items-center gap-3 sm:gap-5 lg:gap-7">
          <Image
            src="/images/LOGO.png"
            alt="TCE Cyclothon 2027 — Pedal Against Drugs"
            width={1050}
            height={488}
            priority
            sizes="(max-width: 639px) 96px, (max-width: 1023px) 176px, 224px"
            className="h-auto w-24 shrink-0 object-contain sm:w-44 lg:w-56"
          />
          <h1 id="hero-heading" className="min-w-0 flex-1 text-left text-deep-green">
            <span className="block whitespace-nowrap text-[clamp(1.05rem,5vw,1.75rem)] font-bold leading-none tracking-[-0.04em] sm:hidden">
              Pedal against Drugs
            </span>
            <span className="hidden sm:block">
              {enabled ? (
                <StrokeText
                  text={headline}
                  strokeColor="var(--brand-forest-green)"
                  fillColor="currentColor"
                  strokeStyle="solid"
                  strokeWidth={1.8}
                  drawDuration={1.4}
                  fillDelay={0.15}
                  stagger={0.04}
                  ease="power2.out"
                  trigger="mount"
                  initialSize={{ width: 879.56, height: 140.61 }}
                  fillMode="wipe"
                  wipeFrom="left"
                  fontSize={88}
                  fontWeight={700}
                  letterSpacing={-3}
                  hoverRedraw={true}
                  onInitialComplete={handleHeadlineComplete}
                />
              ) : <StaticHeadline />}
            </span>
          </h1>
        </div>
        {children}
      </div>
    </>
  );
}
