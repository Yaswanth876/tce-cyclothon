"use client";

import { useEffect, useRef } from "react";

export default function HeroVideo({ poster, playing }: { poster: string; playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (playing) {
      // The poster remains visible if the browser blocks autoplay.
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [playing]);

  return (
    <video
      ref={ref}
      src="https://res.cloudinary.com/iogt2eaj/video/upload/v1797053202/hero_loop.mp4"
      poster={poster}
      preload="metadata"
      muted
      loop
      playsInline
      aria-hidden="true"
      onPlaying={(event) => { event.currentTarget.style.opacity = "1"; }}
      onError={(event) => { event.currentTarget.style.opacity = "0"; }}
      className="absolute inset-0 h-full w-full object-cover object-[center_45%] opacity-0 motion-safe:transition-opacity motion-safe:duration-[1200ms] motion-safe:ease-in-out"
    />
  );
}
