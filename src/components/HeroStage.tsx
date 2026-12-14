"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { HeroMedia } from "./HeroMedia";
import { Spotlight } from "./ui/Spotlight";
import StrokeText from "./ui/StrokeText";

interface HeroStageProps {
  children: ReactNode;
}

/**
 * Coordinates the desktop hero sequence: GridScan background + StrokeText
 * headline animation first, then loads and fades in the hero background video
 * once the headline animation completes.
 */
export function HeroStage({ children }: HeroStageProps) {
  const [headlineDone, setHeadlineDone] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  const handleHeadlineComplete = useCallback(() => {
    setHeadlineDone(true);
  }, []);

  const handleVideoPlaying = useCallback(() => {
    setVideoPlaying(true);
  }, []);

  useEffect(() => {
    if (headlineDone) return;
    const fallback = window.setTimeout(() => {
      setHeadlineDone(true);
    }, 4500);
    return () => window.clearTimeout(fallback);
  }, [headlineDone]);

  return (
    <>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <HeroMedia
          readyForVideo={headlineDone}
          onVideoPlaying={handleVideoPlaying}
        />
        <div
          className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-[1200ms] motion-safe:ease-in-out ${
            videoPlaying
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

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-16 sm:px-10 md:px-12 lg:px-16">
        <div className="max-w-5xl">
          <h1 id="hero-heading" className="mb-6 text-center text-deep-green">
            <StrokeText
              text="Pedal against Drugs"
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
              fontWeight={800}
              letterSpacing={-3}
              hoverRedraw={true}
              onInitialComplete={handleHeadlineComplete}
            />
          </h1>
        </div>
        {children}
      </div>
    </>
  );
}
