"use client";

import React, { memo, useEffect, useRef } from "react";
import {
  CyclistSilhouette,
  THETA0,
  type CyclistHandle,
} from "@/components/preloader/CyclistSilhouette";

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

  useEffect(() => {
    const track = trackRef.current;
    const fill = fillRef.current;
    const bike = bikeRef.current;
    const facing = facingRef.current;
    if (!track || !fill || !bike || !facing) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId: number | null = null;
    let lastTime = 0;
    let maxScroll = 0;
    let targetY = window.scrollY;
    let currentY = targetY;
    let targetProgress = 0;
    let direction = 1;
    let previousPercent = -1;
    let travel = 0;

    const paint = () => {
      const progress = progressRef.current;
      const pct = Math.round(progress * 100);
      fill.style.transform = `scaleX(${progress})`;
      bike.style.transform = `translate3d(${progress * travel}px, 0, 0)`;
      riderRef.current?.ride(
        THETA0 + (currentY / 160) * Math.PI * 2,
        (currentY / 55) * Math.PI * 2,
        pct === 100 ? 18 : 0
      );
      if (pct !== previousPercent) {
        track.setAttribute("aria-valuenow", String(pct));
        track.setAttribute("aria-valuetext", `${pct}% through the page`);
        previousPercent = pct;
      }
    };

    const tick = (now: number) => {
      rafId = null;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const dp = targetProgress - progressRef.current;
      const ds = targetY - currentY;
      if (!motionQuery.matches && (Math.abs(dp) > 0.0001 || Math.abs(ds) > 0.05)) {
        const alpha = 1 - Math.exp(-14 * dt);
        progressRef.current += dp * alpha;
        currentY += ds * alpha;
        rafId = requestAnimationFrame(tick);
      } else {
        progressRef.current = targetProgress;
        currentY = targetY;
      }
      paint();
    };

    const syncFromScroll = () => {
      const y = window.scrollY;
      const delta = y - targetY;
      if (Math.abs(delta) > 1 && Math.sign(delta) !== direction) {
        direction = Math.sign(delta);
        facing.style.transform = `scaleX(${direction})`;
      }
      targetY = y;
      targetProgress = maxScroll > 0 ? Math.max(0, Math.min(1, y / maxScroll)) : 0;
      if (rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const measure = () => {
      const nextMax = getMaxScroll();
      // Scroll anchoring can move the page by exactly the navbar's height change.
      // Keep the rider facing the user's direction through that adjustment.
      if (window.scrollY > 0 && window.scrollY - targetY === nextMax - maxScroll) {
        targetY = window.scrollY;
      }
      maxScroll = nextMax;
      travel = Math.max(0, track.clientWidth - bike.offsetWidth - 2 * bike.offsetLeft);
      syncFromScroll();
    };

    measure();
    progressRef.current = targetProgress;
    paint();
    window.addEventListener("scroll", syncFromScroll, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("pageshow", measure);
    motionQuery.addEventListener("change", syncFromScroll);
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(document.body);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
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
      className="absolute bottom-0 left-0 right-0 z-40 select-none"
    >
      {/* Cyclist silhouette riding on top of the progress bar */}
      <div
        ref={bikeRef}
        className="pointer-events-none absolute bottom-[3px] left-[6px] w-[26px] sm:left-[12px] sm:w-[32px] will-change-transform"
      >
        <div
          ref={facingRef}
          style={{
            filter:
              "drop-shadow(0 0 1.2px color-mix(in srgb, var(--brand-white) 90%, transparent)) drop-shadow(0 2px 4px color-mix(in srgb, var(--brand-deep-green) 40%, transparent))",
          }}
          className="relative motion-safe:transition-transform motion-safe:duration-150"
        >
          <CyclistSilhouette
            t={5}
            rideRef={riderRef}
            className="w-full block"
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
        className="relative block h-3 w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forest-green"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3.5px] bg-deep-green/15"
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
