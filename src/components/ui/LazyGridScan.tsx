"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const GridScan = dynamic(() => import("./GridScan"), { ssr: false });

type DataConnection = EventTarget & { saveData?: boolean };

export default function LazyGridScan() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    const { connection } = navigator as Navigator & {
      connection?: DataConnection;
    };
    const eligible = () => desktop.matches && !connection?.saveData;
    let cancelPending: (() => void) | undefined;

    function update() {
      cancelPending?.();
      if (!eligible()) {
        setEnabled(false);
        return;
      }

      const frame = requestAnimationFrame(() => {
        const mount = () => setEnabled(eligible());
        if (typeof window.requestIdleCallback === "function") {
          const idle = window.requestIdleCallback(mount, { timeout: 1500 });
          cancelPending = () => window.cancelIdleCallback(idle);
        } else {
          const timer = window.setTimeout(mount, 50);
          cancelPending = () => window.clearTimeout(timer);
        }
      });
      cancelPending = () => cancelAnimationFrame(frame);
    }

    update();
    desktop.addEventListener("change", update);
    connection?.addEventListener("change", update);
    return () => {
      cancelPending?.();
      desktop.removeEventListener("change", update);
      connection?.removeEventListener("change", update);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-45"
    >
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
