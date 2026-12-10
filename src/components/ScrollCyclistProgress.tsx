"use client";

import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useSyncExternalStore,
} from "react";
import { CyclistSilhouette, THETA0 } from "@/components/preloader/CyclistSilhouette";

const subscribeToMount = () => () => {};
const getMountedSnapshot = () => true;
const getServerMountedSnapshot = () => false;
const getMaxScroll = () =>
  Math.max(
    0,
    Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    ) - window.innerHeight
  );

export function ScrollCyclistProgress() {
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getMountedSnapshot,
    getServerMountedSnapshot
  );
  const [scrollProgress, setScrollProgress] = useState(0);
  const [crankAngle, setCrankAngle] = useState(THETA0);
  const [wheelAngle, setWheelAngle] = useState(0);
  const [bikeWidth, setBikeWidth] = useState(48);
  const [viewportWidth, setViewportWidth] = useState(1200);
  const [direction, setDirection] = useState<1 | -1>(1);

  const rafIdRef = useRef<number | null>(null);
  const animationFrameRef = useRef<FrameRequestCallback | null>(null);
  const targetRef = useRef({ progress: 0, scrollY: 0 });
  const currentRef = useRef({ progress: 0, scrollY: 0 });
  const reducedMotionRef = useRef(false);

  // Update layout bounds on mount and resize
  useEffect(() => {
    const handleResize = () => {
      const vw = window.innerWidth;
      setViewportWidth(vw);
      // Responsive bike width: 38px on small mobile, 48px on tablet/desktop
      setBikeWidth(vw < 640 ? 38 : 48);
    };

    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Sync target position and wake up the damped RAF interpolation loop
  const updateTarget = useCallback(() => {
    const scrollY =
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;
    const maxScroll = getMaxScroll();

    const progress =
      maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

    if (scrollY > targetRef.current.scrollY + 1) {
      setDirection(1);
    } else if (scrollY < targetRef.current.scrollY - 1) {
      setDirection(-1);
    }

    targetRef.current = { progress, scrollY };

    if (reducedMotionRef.current) {
      currentRef.current = targetRef.current;
      setScrollProgress(progress);
      setCrankAngle(THETA0 + (scrollY / 160) * Math.PI * 2);
      setWheelAngle((scrollY / 55) * Math.PI * 2);
      return;
    }

    if (rafIdRef.current === null && animationFrameRef.current) {
      rafIdRef.current = requestAnimationFrame(animationFrameRef.current);
    }
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    reducedMotionRef.current = motionPreference.matches;

    let lastTimestamp = performance.now();

    const animate: FrameRequestCallback = (now) => {
      if (reducedMotionRef.current) {
        rafIdRef.current = null;
        return;
      }

      rafIdRef.current = null;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) / 1000));
      lastTimestamp = now;
      // Frame-rate independent exponential damping (buttery across 60Hz & 120Hz)
      const smoothing = 1 - Math.exp(-14 * dt);

      const target = targetRef.current;
      const current = currentRef.current;

      const dp = target.progress - current.progress;
      const ds = target.scrollY - current.scrollY;

      if (Math.abs(dp) > 0.0001 || Math.abs(ds) > 0.05) {
        current.progress += dp * smoothing;
        current.scrollY += ds * smoothing;

        setScrollProgress(current.progress);
        setCrankAngle(THETA0 + (current.scrollY / 160) * Math.PI * 2);
        setWheelAngle((current.scrollY / 55) * Math.PI * 2);
        rafIdRef.current = requestAnimationFrame(animate);
      } else {
        current.progress = target.progress;
        current.scrollY = target.scrollY;
        setScrollProgress(target.progress);
        setCrankAngle(THETA0 + (target.scrollY / 160) * Math.PI * 2);
        setWheelAngle((target.scrollY / 55) * Math.PI * 2);
      }
    };
    animationFrameRef.current = animate;

    const handleMotionPreferenceChange = () => {
      reducedMotionRef.current = motionPreference.matches;
      if (motionPreference.matches) {
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current);
          rafIdRef.current = null;
        }
        currentRef.current = { ...targetRef.current };
        setScrollProgress(currentRef.current.progress);
        return;
      }

      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(animate);
      }
    };

    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget, { passive: true });
    window.addEventListener("pageshow", updateTarget);
    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    const sizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateTarget);
    sizeObserver?.observe(document.documentElement);
    sizeObserver?.observe(document.body);

    updateTarget();
    currentRef.current = { ...targetRef.current };
    setScrollProgress(currentRef.current.progress);
    setCrankAngle(THETA0 + (currentRef.current.scrollY / 160) * Math.PI * 2);
    setWheelAngle((currentRef.current.scrollY / 55) * Math.PI * 2);

    return () => {
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
      window.removeEventListener("pageshow", updateTarget);
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange
      );
      sizeObserver?.disconnect();
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
      animationFrameRef.current = null;
    };
  }, [updateTarget]);

  const scrollToProgress = (progress: number) => {
    const maxScroll = getMaxScroll();

    window.scrollTo({
      top: Math.max(0, Math.min(1, progress)) * maxScroll,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickRatio = (e.clientX - rect.left) / rect.width;
    scrollToProgress(clickRatio);
  };

  const handleTrackKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 0.1 : 0.02;
    let nextProgress: number;

    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        nextProgress = scrollProgress - step;
        break;
      case "ArrowRight":
      case "ArrowUp":
        nextProgress = scrollProgress + step;
        break;
      case "PageDown":
        nextProgress = scrollProgress + 0.1;
        break;
      case "PageUp":
        nextProgress = scrollProgress - 0.1;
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

  // Horizontal translation calculation:
  // From padding on the left to (viewportWidth - bikeWidth - padding) on the right
  const padding = viewportWidth < 640 ? 6 : 12;
  const usableWidth = Math.max(0, viewportWidth - bikeWidth - padding * 2);
  const bikeX = padding + scrollProgress * usableWidth;

  const pct = Math.round(scrollProgress * 100);

  if (!mounted) {
    return null;
  }

  return (
    <aside
      aria-label="Page scroll progress"
      className="fixed bottom-0 left-0 right-0 z-40 select-none"
    >
      {/* ============================================================== */}
      {/* 1. CYCLIST SILHOUETTE (RIDES DIRECTLY ON TOP OF THE LINE)       */}
      {/* ============================================================== */}
      <div
        className="pointer-events-none absolute bottom-[3px] left-0 will-change-transform motion-reduce:hidden"
        style={{
          transform: `translate3d(${bikeX}px, 0, 0)`,
        }}
      >
        {/* The Animated Cyclist Silhouette */}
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
            t={5.0} // In racing posture, hands on the hoods, helmet on
            crank={crankAngle}
            wheel={wheelAngle}
            wheelieAngle={pct >= 99.5 ? 18 : 0} // Celebratory wheelie at the finish line!
            className="w-full block"
          />
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. THE PROGRESS LINE AT THE BOTTOM OF THE SCREEN               */}
      {/* ============================================================== */}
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
        className="relative block h-11 w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forest-green"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3.5px] bg-deep-green/15 backdrop-blur-sm"
        >
          <div
            className="h-full w-full origin-left bg-gradient-to-r from-forest-green via-primary to-forest-green will-change-transform"
            style={{
              transform: `scaleX(${scrollProgress})`,
            }}
          />
        </div>
      </div>
    </aside>
  );
}
