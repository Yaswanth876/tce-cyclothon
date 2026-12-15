"use client";

import { useEffect, useRef } from "react";
import { RegisterButton } from "./RegisterButton";

export function MobileRegistrationBar() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = bar.current;
    const hero = document.getElementById("hero");
    if (!element || !hero) return;

    // Only show the action once the hero has left and neither control is in view.
    const visible = new Set<Element>([hero]);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      element.hidden = visible.size > 0;
    });
    observer.observe(hero);
    document.querySelectorAll("#faq-search, footer").forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={bar}
      hidden
      className="fixed inset-x-0 bottom-0 z-40 bg-background px-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-card md:hidden"
    >
      <RegisterButton className="w-full" />
    </div>
  );
}
