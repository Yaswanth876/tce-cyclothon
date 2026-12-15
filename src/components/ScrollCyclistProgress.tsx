"use client";

import React, { memo, useEffect, useRef } from "react";
import {
  CyclistSilhouette,
  THETA0,
  type CyclistHandle,
} from "@/components/preloader/CyclistSilhouette";

const Rider = memo(CyclistSilhouette);
const ANGLE_STEP = Math.PI / 60; // Three degrees.

function getMaxScroll() {
  const height = Math.max(
    document.documentElement.scrollHeight,
    document.body.scrollHeight
  );
  return Math.max(0, height - window.innerHeight);
}

export const ScrollCyclistProgress = memo(function ScrollCyclistProgress() {
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const bikeRef = useRef<HTMLDivElement>(null);
  const facingRef = useRef<HTMLDivElement>(null);
  const riderRef = useRef<CyclistHandle>(null);
  const progressRef = useRef(0);
  const endTarget = useRef<number | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const fill = fillRef.current;
    const bike = bikeRef.current;
    const facing = facingRef.current;
    if (!track || !fill || !bike || !facing) return;

    const header = track.closest("header");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId: number | null = null;
    let lastWheel = -Infinity;
    let lastWheelie = false;
    let scrolled = false;
    let maxScroll = 0;
    let targetY = window.scrollY;
    let targetProgress = 0;
    let direction = 1;
    let previousPercent = -1;
    let trackWidth = 0;
    let bikeWidth = 0;

    const paint = () => {
      const progress = progressRef.current;
      const pct = Math.round(progress * 100);
      fill.style.transform = `scaleX(${progress})`;
      // Follow the fill edge, keeping both wheels on screen at either end.
      const x = Math.max(0, Math.min(progress * trackWidth - bikeWidth / 2, trackWidth - bikeWidth));
      bike.style.transform = `translate3d(${x}px, 0, 0)`;
      // The wheel turns faster than the crank, so its angle bounds both changes.
      const wheel = (targetY / 55) * Math.PI * 2;
      const wheelie = pct === 100;
      if (!motionQuery.matches && (Math.abs(wheel - lastWheel) >= ANGLE_STEP || wheelie !== lastWheelie)) {
        riderRef.current?.ride(THETA0 + (targetY / 160) * Math.PI * 2, wheel, wheelie ? 18 : 0);
        lastWheel = wheel;
        lastWheelie = wheelie;
      }
      if (pct !== previousPercent) {
        track.setAttribute("aria-valuenow", String(pct));
        track.setAttribute("aria-valuetext", `${pct}% through the page`);
        previousPercent = pct;
      }
    };

    const tick = () => {
      rafId = null;
      progressRef.current = targetProgress;
      paint();
    };

    const syncFromScroll = () => {
      const y = window.scrollY;
      if (scrolled !== (y > 12)) {
        scrolled = y > 12;
        header?.toggleAttribute("data-scrolled", scrolled);
      }
      const delta = y - targetY;
      if (Math.abs(delta) > 1 && Math.sign(delta) !== direction) {
        direction = Math.sign(delta);
        facing.style.transform = `scaleX(${direction})`;
      }
      targetY = y;
      targetProgress = maxScroll > 0 ? Math.max(0, Math.min(1, y / maxScroll)) : 0;
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const measure = () => {
      maxScroll = getMaxScroll();
      trackWidth = track.clientWidth;
      bikeWidth = bike.offsetWidth;
      syncFromScroll();
    };

    // content-visibility can replace estimated section heights during a jump.
    // Correct only a completed End jump, never an interrupted user scroll.
    const finishJump = () => {
      const target = endTarget.current;
      endTarget.current = null;
      if (target === null || Math.abs(window.scrollY - target) > 1) return;
      const bottom = getMaxScroll();
      if (bottom > target + 1) window.scrollTo({ top: bottom, behavior: "instant" });
    };

    measure();
    window.addEventListener("scrollend", finishJump);
    // Only document scroll changes window.scrollY. Nested panels keep their own progress.
    window.addEventListener("scroll", syncFromScroll, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("pageshow", measure);
    motionQuery.addEventListener("change", syncFromScroll);
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(document.body);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scrollend", finishJump);
      window.removeEventListener("scroll", syncFromScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pageshow", measure);
      motionQuery.removeEventListener("change", syncFromScroll);
      resizeObserver.disconnect();
    };
  }, []);

  const scrollToProgress = (nextProgress: number) => {
    const maxScroll = getMaxScroll();
    const clamped = Math.max(0, Math.min(1, nextProgress));
    endTarget.current = clamped === 1 ? maxScroll : null;
    window.scrollTo({
      top: clamped * maxScroll,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    scrollToProgress(ratio);
  };

  const handleTrackKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const progress = progressRef.current;
    const step = event.shiftKey ? 0.1 : 0.02;
    let nextProgress: number;

    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        nextProgress = progress - step;
        break;
      case "ArrowRight":
      case "ArrowUp":
        nextProgress = progress + step;
        break;
      case "PageDown":
        nextProgress = progress + 0.1;
        break;
      case "PageUp":
        nextProgress = progress - 0.1;
        break;
      case "Home":
        nextProgress = 0;
        break;
      case "End":
        nextProgress = 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    scrollToProgress(nextProgress);
  };

  return (
    <aside
      aria-label="Page scroll progress"
      className="absolute inset-x-0 bottom-0 z-30 select-none [--track-height:3.5px]"
    >
      {/* Cyclist silhouette riding on top of the progress bar */}
      <div
        ref={bikeRef}
        className="pointer-events-none absolute bottom-[var(--track-height)] left-0 w-6 will-change-transform sm:w-[30px]"
      >
        <div
          ref={facingRef}
          style={{
            filter:
              "drop-shadow(0 0 1.2px color-mix(in srgb, var(--brand-white) 90%, transparent)) drop-shadow(0 2px 4px color-mix(in srgb, var(--brand-deep-green) 40%, transparent))",
          }}
          className="relative motion-safe:transition-transform motion-safe:duration-150"
        >
          {/* The axle midpoint is 46 units right of center in the 945-unit SVG. */}
          <Rider
            t={5}
            rideRef={riderRef}
            className="block w-full -translate-x-[4.87%]"
          />
        </div>
      </div>

      {/* Bottom progress track */}
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-valuenow={0}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext="0% through the page"
        aria-orientation="horizontal"
        aria-label="Page scroll position. Use arrow keys to navigate."
        onClick={handleTrackClick}
        onKeyDown={handleTrackKeyDown}
        title="Scroll progress. Click or use arrow keys to navigate."
        className="relative block h-11 w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forest-green"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[var(--track-height)] bg-deep-green/15"
        >
          <div
            ref={fillRef}
            className="h-full w-full origin-left bg-gradient-to-r from-forest-green via-primary to-forest-green will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </aside>
  );
});
