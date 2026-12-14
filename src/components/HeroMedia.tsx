"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const HeroVideo = dynamic(() => import("./HeroVideo"), { ssr: false });

type DataConnection = EventTarget & { saveData?: boolean };

export function HeroMedia() {
  const image = useRef<HTMLImageElement>(null);
  const [poster, setPoster] = useState("");
  const [video, setVideo] = useState<"off" | "playing" | "paused">("off");

  useEffect(() => {
    if (!poster || !image.current) return;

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
      if (!eligible()) {
        setVideo("off");
        return;
      }
      if (!visible || document.hidden) {
        // Keep a mounted video buffered so scrolling back doesn't restart it.
        setVideo((current) => current === "playing" ? "paused" : current);
        return;
      }
      if (document.readyState !== "complete") return;

      // Let the decoded poster paint before requesting the player and MP4.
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
    observer.observe(image.current);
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
  }, [poster]);

  return (
    <>
      <Image
        ref={image}
        src="/images/hero-poster.webp"
        alt=""
        fill
        preload
        sizes="(min-width: 768px) calc(100vw - 32px), calc(100vw - 24px)"
        className="object-cover object-[center_45%]"
        onLoad={(event) => setPoster(event.currentTarget.currentSrc)}
      />
      {poster && video !== "off" && (
        <HeroVideo poster={poster} playing={video === "playing"} />
      )}
    </>
  );
}
