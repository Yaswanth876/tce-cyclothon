"use client";

import { useEffect } from "react";

type MotionStyle = "fade" | "rise" | "left" | "right" | "scale";

const SECTION_SELECTOR = "main section, footer";

const SECTION_MOTION_STYLES: Record<string, MotionStyle> = {
  hero: "rise",
  mission: "left",
  route: "right",
  kit: "scale",
  gallery: "rise",
  history: "left",
  sponsors: "right",
  faq: "rise",
  "contact-maps": "left",
  "organizing-institution": "left",
  "title-sponsors": "rise",
  "event-partners": "right",
  footer: "fade",
};

function sectionMotionStyle(section: HTMLElement): MotionStyle {
  const label = section
    .getAttribute("aria-labelledby")
    ?.split(/\s+/)[0]
    ?.replace(/-heading$/, "");
  const sectionKey =
    section.id || label || (section.tagName === "FOOTER" ? "footer" : "");

  return SECTION_MOTION_STYLES[sectionKey] ?? "fade";
}

export function MotionEnhancements() {
  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (motionPreference.matches || !("IntersectionObserver" in window)) {
      return;
    }

    const clearQueuedElements = () => {
      document
        .querySelectorAll<HTMLElement>('[data-motion-queued="true"]')
        .forEach((element) => element.removeAttribute("data-motion-queued"));
    };

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const element = entry.target as HTMLElement;
          currentObserver.unobserve(element);
          element.removeAttribute("data-motion-queued");
          element.dataset.motionVisible = "true";
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    const queueElement = (element: HTMLElement) => {
      if (
        element.dataset.motionVisible === "true" ||
        element.dataset.motionQueued === "true"
      ) {
        return;
      }
      element.dataset.motionQueued = "true";
      observer.observe(element);
    };

    const heroSection = document.getElementById("hero");
    if (heroSection) {
      heroSection.dataset.motionSection = "fade";
      heroSection.dataset.motionVisible = "true";
    }

    document
      .querySelectorAll<HTMLElement>(SECTION_SELECTOR)
      .forEach((section) => {
        if (section.id === "hero") return;
        if (!section.dataset.motionSection) {
          section.dataset.motionSection = sectionMotionStyle(section);
        }
        queueElement(section);
      });

    document
      .querySelectorAll<HTMLElement>("[data-motion-reveal]")
      .forEach((element) => {
        if (element.closest("#hero")) return;
        queueElement(element);
      });

    document.documentElement.dataset.motionReady = "true";

    const stopForReducedMotion = () => {
      if (!motionPreference.matches) return;
      observer.disconnect();
      clearQueuedElements();
      delete document.documentElement.dataset.motionReady;
    };

    motionPreference.addEventListener("change", stopForReducedMotion);

    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", stopForReducedMotion);
      clearQueuedElements();
      delete document.documentElement.dataset.motionReady;
    };
  }, []);

  return null;
}
