"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  CyclistSilhouette,
  THETA0,
} from "@/components/preloader/CyclistSilhouette";

const subscribeNoop = () => () => {};
const getClientMounted = () => true;
const getServerMounted = () => false;

function getScrollMetrics() {
  const scrollY =
    window.scrollY ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0;

  const docHeight = Math.max(
    document.documentElement.scrollHeight,
    document.body.scrollHeight
  );
  const maxScroll = Math.max(0, docHeight - window.innerHeight);
  const progress =
    maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

  return { scrollY, maxScroll, progress };
}

export function ScrollCyclistProgress() {
  const mounted = useSyncExternalStore(
    subscribeNoop,
    getClientMounted,
    getServerMounted
  );

  const [progress, setProgress] = useState(0);
  const [crankAngle, setCrankAngle] = useState(THETA0);
  const [wheelAngle, setWheelAngle] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [viewportWidth, setViewportWidth] = useState(1200);

  const targetRef = useRef({ progress: 0, scrollY: 0 });
  const currentRef = useRef({ progress: 0, scrollY: 0 });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId: number | null = null;
    let lastTime = performance.now();

    const applyState = (p: number, y: number) => {
      setProgress(p);
      setCrankAngle(THETA0 + (y / 160) * Math.PI * 2);
      setWheelAngle((y / 55) * Math.PI * 2);
    };

    const tick = (now: number) => {
      rafId = null;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const target = targetRef.current;
      const current = currentRef.current;

      if (motionQuery.matches) {
        current.progress = target.progress;
        current.scrollY = target.scrollY;
        applyState(current.progress, current.scrollY);
        return;
      }

      const alpha = 1 - Math.exp(-14 * dt);
      const dp = target.progress - current.progress;
      const ds = target.scrollY - current.scrollY;

      if (Math.abs(dp) > 0.0001 || Math.abs(ds) > 0.05) {
        current.progress += dp * alpha;
        current.scrollY += ds * alpha;
        applyState(current.progress, current.scrollY);
        rafId = requestAnimationFrame(tick);
      } else {
        current.progress = target.progress;
        current.scrollY = target.scrollY;
        applyState(current.progress, current.scrollY);
      }
    };

    const syncFromScroll = () => {
      const { scrollY, progress: nextProgress } = getScrollMetrics();

      if (scrollY > targetRef.current.scrollY + 1) {
        setDirection(1);
      } else if (scrollY < targetRef.current.scrollY - 1) {
        setDirection(-1);
      }

      targetRef.current = { progress: nextProgress, scrollY };

      if (motionQuery.matches) {
        currentRef.current = { ...targetRef.current };
        applyState(nextProgress, scrollY);
        return;
      }

      if (rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      setViewportWidth(window.innerWidth);
      syncFromScroll();
    };

    // Initialize immediately on mount
    setViewportWidth(window.innerWidth);
    const initial = getScrollMetrics();
    targetRef.current = { progress: initial.progress, scrollY: initial.scrollY };
    currentRef.current = { progress: initial.progress, scrollY: initial.scrollY };
    applyState(initial.progress, initial.scrollY);

    window.addEventListener("scroll", syncFromScroll, { passive: true });
    document.addEventListener("scroll", syncFromScroll, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("pageshow", syncFromScroll);
    motionQuery.addEventListener("change", syncFromScroll);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(syncFromScroll)
        : null;
    resizeObserver?.observe(document.documentElement);
    resizeObserver?.observe(document.body);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", syncFromScroll);
      document.removeEventListener("scroll", syncFromScroll, { capture: true });
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pageshow", syncFromScroll);
      motionQuery.removeEventListener("change", syncFromScroll);
      resizeObserver?.disconnect();
    };
  }, []);

  const scrollToProgress = (nextProgress: number) => {
    const { maxScroll } = getScrollMetrics();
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

  if (!mounted) {
    return null;
  }

  const bikeWidth = viewportWidth < 640 ? 26 : 32;
  const padding = viewportWidth < 640 ? 6 : 12;
  const usableWidth = Math.max(0, viewportWidth - bikeWidth - padding * 2);
  const bikeX = padding + progress * usableWidth;
  const pct = Math.round(progress * 100);

  return (
    <aside
      aria-label="Page scroll progress"
      className="absolute bottom-0 left-0 right-0 z-40 select-none"
    >
      {/* Cyclist silhouette riding on top of the progress bar */}
      <div
        className="pointer-events-none absolute bottom-[3px] left-0 will-change-transform"
        style={{
          transform: `translate3d(${bikeX}px, 0, 0)`,
        }}
      >
        <div
          style={{
            width: `${bikeWidth}px`,
            transform: `scaleX(${direction})`,
            filter:
              "drop-shadow(0 0 1.2px color-mix(in srgb, var(--brand-white) 90%, transparent)) drop-shadow(0 2px 4px color-mix(in srgb, var(--brand-deep-green) 40%, transparent))",
          }}
          className="relative transition-transform duration-150"
        >
          <CyclistSilhouette
            t={5.0}
            crank={crankAngle}
            wheel={wheelAngle}
            wheelieAngle={pct >= 99.5 ? 18 : 0}
            className="w-full block"
          />
        </div>
      </div>

      {/* Bottom progress track */}
      <div
        role="slider"
        tabIndex={0}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${pct}% through the page`}
        aria-orientation="horizontal"
        aria-label="Page scroll position. Use arrow keys to navigate."
        onClick={handleTrackClick}
        onKeyDown={handleTrackKeyDown}
        title="Scroll progress. Click or use arrow keys to navigate."
        className="relative block h-3 w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forest-green"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3.5px] bg-deep-green/15 backdrop-blur-sm"
        >
          <div
            className="h-full w-full origin-left bg-gradient-to-r from-forest-green via-primary to-forest-green will-change-transform"
            style={{
              transform: `scaleX(${progress})`,
            }}
          />
        </div>
      </div>
    </aside>
  );
}
