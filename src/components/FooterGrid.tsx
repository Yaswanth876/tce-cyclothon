"use client";

import dynamic from "next/dynamic";
import { useDesktopEffects } from "@/lib/useDesktopEffects";

const GridScan = dynamic(() => import("./ui/GridScan"), { ssr: false });

export function FooterGrid() {
  const enabled = useDesktopEffects();
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-45"
    >
      <GridScan
        linesColor="#26593b"
        scanColor="#4ade80"
        cells={8}
        depth={3}
        scanDuration={2.4}
        scanDelay={1.6}
        clickEffect="ping"
        dpr={1}
      />
    </div>
  );
}
