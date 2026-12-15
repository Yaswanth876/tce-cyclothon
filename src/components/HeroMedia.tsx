"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const HeroVideo = dynamic(() => import("./HeroVideo"), { ssr: false });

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
    const hero = container.current?.closest("#hero");
    if (!hero) return;

    let visible = false;
    let cancelPending: (() => void) | undefined;

    function update() {
      cancelPending?.();
      if (!readyForVideo) {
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
    observer.observe(hero);
    update();
    window.addEventListener("load", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      cancelPending?.();
      observer.disconnect();
      window.removeEventListener("load", update);
      document.removeEventListener("visibilitychange", update);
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
