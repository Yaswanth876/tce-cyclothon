"use client";

import { useEffect, useRef, useState } from "react";

const CERT_WIDTH = 1120;
const CERT_HEIGHT = 792;

export function CertificatePreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.45);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const { clientWidth, clientHeight } = el;
      if (!clientWidth || !clientHeight) return;
      const nextScale = Math.min(
        clientWidth / CERT_WIDTH,
        clientHeight / CERT_HEIGHT
      );
      setScale(nextScale);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative bg-[#faf9f5] overflow-hidden flex items-center justify-center"
    >
      <div
        style={{
          width: CERT_WIDTH,
          height: CERT_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
        }}
        className="shrink-0"
      >
        <iframe
          src="/certificate.html"
          title="TCE Cyclothon Certificate of Participation"
          scrolling="no"
          className="w-full h-full border-0 pointer-events-none"
        />
      </div>
    </div>
  );
}
