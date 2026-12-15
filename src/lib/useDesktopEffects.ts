"use client";

import { useEffect, useState } from "react";

export function useDesktopEffects() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Media queries react to width and input changes, including rotation.
    const desktop = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    const { connection } = navigator as Navigator & {
      connection?: EventTarget & { saveData?: boolean };
    };
    const eligible = () => desktop.matches && !connection?.saveData;
    let cancelPending: (() => void) | undefined;

    function update() {
      cancelPending?.();
      if (!eligible()) {
        setEnabled(false);
        return;
      }
      const mount = () => setEnabled(eligible());
      if (typeof window.requestIdleCallback === "function") {
        const idle = window.requestIdleCallback(mount, { timeout: 300 });
        cancelPending = () => window.cancelIdleCallback(idle);
      } else {
        const timer = window.setTimeout(mount, 50);
        cancelPending = () => window.clearTimeout(timer);
      }
    }

    update();
    desktop.addEventListener("change", update);
    connection?.addEventListener?.("change", update);
    return () => {
      cancelPending?.();
      desktop.removeEventListener("change", update);
      connection?.removeEventListener?.("change", update);
    };
  }, []);

  return enabled;
}
