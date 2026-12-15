"use client";

import dynamic from "next/dynamic";
import { useDesktopEffects } from "@/lib/useDesktopEffects";

const MotionEnhancements = dynamic(
  () => import("../MotionEnhancements").then((mod) => mod.MotionEnhancements),
  { ssr: false }
);
const GridScan = dynamic(() => import("./GridScan"), { ssr: false });

export default function BackgroundScene() {
  const enabled = useDesktopEffects();

  if (!enabled) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-45"
        style={{ background: "radial-gradient(ellipse at 85% 15%, var(--brand-soft-mint), transparent 70%)" }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-45"
    >
      <MotionEnhancements />
      <GridScan
        lightMode
        linesColor="#cfe6da"
        scanColor="#15803d"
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
