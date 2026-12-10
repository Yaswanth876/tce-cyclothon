"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export interface AnimatedCounterProps {
  /** Final numeric target to count up to. */
  target: number;
  /** Optional text appended after the number (e.g. " KM", "+"). */
  suffix?: string;
  /** Optional text prepended before the number. */
  prefix?: string;
  /** Animation duration in milliseconds. Defaults to 1200ms. */
  duration?: number;
  className?: string;
}

/**
 * Viewport-triggered number counter with zero layout shift (locked width)
 * and prefers-reduced-motion compliance.
 */
export function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 1200,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState<number>(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId: number | null = null;
    let hasStarted = false;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      rafId = requestAnimationFrame(() => setValue(target));
      return () => {
        if (rafId !== null) cancelAnimationFrame(rafId);
      };
    }

    const startAnimation = () => {
      if (hasStarted) return;
      hasStarted = true;

      const startTime = performance.now();
      let lastDisplayed = -1;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // Smooth easeOutCubic deceleration as it approaches the target
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);

        if (current !== lastDisplayed) {
          lastDisplayed = current;
          setValue(current);
        }

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setValue(target);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [target, duration]);

  const formattedTarget = `${prefix}${target.toLocaleString("en-IN")}${suffix}`;
  const formattedCurrent = `${prefix}${value.toLocaleString("en-IN")}${suffix}`;

  return (
    <span
      ref={ref}
      aria-label={formattedTarget}
      className={cn("inline-grid place-items-center", className)}
    >
      {/* Hidden target reserves exact final width to prevent layout jitter */}
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 select-none tabular-nums"
      >
        {formattedTarget}
      </span>
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1 tabular-nums"
      >
        {formattedCurrent}
      </span>
    </span>
  );
}
