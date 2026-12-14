"use client";

import { useCallback, useRef, useState } from "react";
import { MapPin, Calendar } from "lucide-react";
import { RegisterButton } from "./RegisterButton";
import { Spotlight } from "./ui/Spotlight";
import StrokeText from "./ui/StrokeText";
import { eventConfig } from "@/data/eventConfig";

export function HeroSection() {
  const { event } = eventConfig;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoVisible, setVideoVisible] = useState(false);
  const startVideo = useCallback(() => {
    const video = videoRef.current;
    if (video?.paused) {
      // Reveal the first frame even if the browser blocks playback.
      void video.play().catch(() => setVideoVisible(true));
    }
  }, []);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative mx-3 md:mx-4 mt-3 md:mt-4 rounded-3xl overflow-hidden min-h-[80vh] md:min-h-[88vh] flex flex-col justify-center"
    >
      <div
        className={`pointer-events-none absolute inset-0 motion-safe:transition-opacity motion-safe:duration-[1200ms] motion-safe:ease-in-out ${
          videoVisible ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      >
        <video
          src="https://res.cloudinary.com/iogt2eaj/video/upload/v1797053202/hero_loop.mp4"
          ref={videoRef}
          onPlaying={() => setVideoVisible(true)}
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="h-full w-full object-cover object-[center_45%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 82% 14%, color-mix(in srgb, var(--brand-primary) 14%, transparent) 0%, transparent 43%), linear-gradient(125deg, rgba(251, 253, 251, 0.97) 0%, color-mix(in srgb, var(--brand-off-white) 88%, transparent) 48%, color-mix(in srgb, var(--brand-soft-mint) 62%, transparent) 100%)",
          }}
        />
      </div>

      <Spotlight className="right-[-5rem] top-[-7rem] z-[1] hidden size-80 sm:block sm:right-[5%] sm:top-[-8rem] sm:size-[34rem]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-16 sm:px-10 md:px-12 lg:px-16">
        <div data-motion-reveal="stagger" className="max-w-5xl">
          <h1
            id="hero-heading"
            aria-label="Pedal against Drugs"
            className="mb-6 text-center text-deep-green"
          >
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
              onInitialComplete={startVideo}
              fillMode="wipe"
              wipeFrom="left"
              fontSize={88}
              fontWeight={800}
              letterSpacing={-3}
              hoverRedraw={true}
            />
          </h1>

          <p
            className="mt-8 sm:mt-12 mb-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {event.venue}
          </p>

          <div
            className="mb-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-charcoal sm:text-base"
          >
            <span className="group flex items-center gap-2">
              <Calendar
                size={16}
                className="shrink-0 text-forest-green transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none"
              />
              {event.date ?? "14 Feb 2027"}
            </span>
            <span className="group flex items-center gap-2">
              <MapPin
                size={16}
                className="shrink-0 text-forest-green transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none"
              />
              {event.city}, {event.state}
            </span>
            <span>Flag-off: {event.flagOffTime ?? "TBD"}</span>
          </div>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            <RegisterButton size="lg" label="Register now" />
            <a
              href="#route"
              className="group inline-flex ui-button ui-button--secondary ui-button--large"
            >
              <span>Explore routes</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 motion-safe:group-hover:translate-x-1 motion-reduce:transition-none"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
