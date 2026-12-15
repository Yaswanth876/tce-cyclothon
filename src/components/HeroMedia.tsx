"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const HeroVideo = dynamic(() => import("./HeroVideo"), { ssr: false });

type DataConnection = EventTarget & { saveData?: boolean };

export function HeroMedia({
  readyForVideo = true,
  onVideoPlaying,
}: {
  readyForVideo?: boolean;
  onVideoPlaying?: () => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [video, setVideo] = useState<"off" | "playing" | "paused">("off");

  useEffect(() => {
    if (!container.current) return;

    const desktop = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    const { connection } = navigator as Navigator & {
      connection?: DataConnection;
    };
    const eligible = () => desktop.matches && !connection?.saveData;
    let visible = false;
    let cancelPending: (() => void) | undefined;

    function update() {
      cancelPending?.();
      if (!eligible() || !readyForVideo) {
        setVideo("off");
        return;
      }
      if (!visible || document.hidden) {
        // Keep a mounted video buffered so scrolling back doesn't restart it.
        setVideo((current) => (current === "playing" ? "paused" : current));
        return;
      }
      if (document.readyState !== "complete") return;

      const frame = requestAnimationFrame(() => {
        const play = () => setVideo("playing");
        if (typeof window.requestIdleCallback === "function") {
          const idle = window.requestIdleCallback(play, { timeout: 1500 });
          cancelPending = () => window.cancelIdleCallback(idle);
        } else {
          const timer = window.setTimeout(play, 50);
          cancelPending = () => window.clearTimeout(timer);
        }
      });
      cancelPending = () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      update();
    });
    observer.observe(container.current);
    update();
    window.addEventListener("load", update);
    document.addEventListener("visibilitychange", update);
    desktop.addEventListener("change", update);
    connection?.addEventListener("change", update);
    return () => {
      cancelPending?.();
      observer.disconnect();
      window.removeEventListener("load", update);
      document.removeEventListener("visibilitychange", update);
      desktop.removeEventListener("change", update);
      connection?.removeEventListener("change", update);
    };
  }, [readyForVideo]);

  return (
    <div ref={container} className="absolute inset-0">
      <Image
        src="/images/hero-poster.webp"
        alt=""
        fill
        priority
        sizes="calc(100vw - 1.5rem)"
        className="object-cover object-center lg:hidden"
      />
      {video !== "off" && (
        <HeroVideo playing={video === "playing"} onPlaying={onVideoPlaying} />
      )}
    </div>
  );
}
