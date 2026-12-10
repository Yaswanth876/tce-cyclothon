"use client";

import { useEffect } from "react";
import gsap from "gsap";

type MotionStyle = "fade" | "rise" | "left" | "right" | "scale";

const TEXT_TAG_SELECTOR =
  ":is(h1, h2, h3, h4, h5, h6, p, blockquote, figcaption, dt, dd)";
const TEXT_SELECTOR = `main ${TEXT_TAG_SELECTOR}, footer ${TEXT_TAG_SELECTOR}`;
const SECTION_SELECTOR = "main section, footer";

const SECTION_MOTION_STYLES: Record<string, MotionStyle> = {
  hero: "rise",
  mission: "left",
  route: "right",
  telemetry: "fade",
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

export function MotionEnhancements() {
  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (
      motionPreference.matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const animatedElements = new Set<HTMLElement>();
    const clearQueuedElements = () => {
      document
        .querySelectorAll<HTMLElement>('[data-motion-queued="true"]')
        .forEach((element) => element.removeAttribute("data-motion-queued"));
    };

    const resolveMotionStyle = (style: string | undefined): MotionStyle => {
      switch (style) {
        case "fade":
        case "left":
        case "right":
        case "scale":
          return style;
        default:
          return "rise";
      }
    };

    const animate = (
      elements: HTMLElement[],
      onComplete: () => void,
      stagger = 0,
      style: MotionStyle = "rise",
      duration = 0.56
    ) => {
      if (elements.length === 0) {
        onComplete();
        return;
      }

      elements.forEach((element) => animatedElements.add(element));
      const offset = window.innerWidth < 640 ? 8 : 12;
      const sideOffset = window.innerWidth < 640 ? 8 : 12;
      const initialState = {
        autoAlpha: 0,
        x: style === "left" ? -sideOffset : style === "right" ? sideOffset : 0,
        y: style === "rise" ? offset : style === "scale" ? 6 : 0,
        scale: style === "scale" ? 0.985 : 1,
      };

      gsap.fromTo(
        elements,
        initialState,
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration,
          ease: "power3.out",
          stagger,
          overwrite: "auto",
          onComplete: () => {
            gsap.set(elements, {
              clearProps: "opacity,transform,visibility",
            });
            onComplete();
          },
        }
      );
    };

    const observeRevealElement = (
      element: HTMLElement,
      allowNested = false
    ) => {
      if (
        element.dataset.motionVisible === "true" ||
        element.dataset.motionQueued === "true"
      ) {
        return;
      }

      const revealParent = element.parentElement?.closest<HTMLElement>(
        "[data-motion-reveal], [data-motion-section]"
      );
      if (
        revealParent &&
        (!allowNested || revealParent.dataset.motionVisible !== "true")
      ) {
        return;
      }

      element.dataset.motionQueued = "true";
      observer.observe(element);
    };

    const observeTextElements = (root: ParentNode) => {
      const elements = Array.from(
        root.querySelectorAll<HTMLElement>(TEXT_SELECTOR)
      );

      if (
        root instanceof HTMLElement &&
        root.matches(TEXT_TAG_SELECTOR) &&
        root.closest("main, footer")
      ) {
        elements.unshift(root);
      }

      elements.forEach((element) => {
        if (
          element.closest("#hero") ||
          element.parentElement?.closest("[data-motion-reveal]") ||
          element.closest('[aria-hidden="true"]') ||
          element.classList.contains("sr-only")
        ) {
          return;
        }

        element.dataset.motionReveal = "text";
        observeRevealElement(element, true);
      });
    };

    const observeNestedRevealElements = (root: HTMLElement) => {
      root
        .querySelectorAll<HTMLElement>(
          '[data-motion-section], [data-motion-reveal]:not([data-motion-reveal="text"])'
        )
        .forEach((element) => observeRevealElement(element, true));
      observeTextElements(root);
    };

    const markVisible = (element: HTMLElement) => {
      element.dataset.motionVisible = "true";
      observeNestedRevealElements(element);
    };

    const observeSectionContents = (section: HTMLElement) => {
      observeNestedRevealElements(section);
    };

    const sectionMotionStyle = (section: HTMLElement): MotionStyle => {
      const label = section
        .getAttribute("aria-labelledby")
        ?.split(/\s+/)[0]
        ?.replace(/-heading$/, "");
      const sectionKey =
        section.id ||
        label ||
        (section.tagName === "FOOTER" ? "footer" : "");

      return SECTION_MOTION_STYLES[sectionKey] ?? "fade";
    };

    const observeSections = (root: ParentNode) => {
      const sections = Array.from(
        root.querySelectorAll<HTMLElement>(SECTION_SELECTOR)
      );

      if (root instanceof HTMLElement && root.matches(SECTION_SELECTOR)) {
        sections.unshift(root);
      }

      sections.forEach((section) => {
        if (section.dataset.motionSection) return;
        section.dataset.motionSection = sectionMotionStyle(section);
        observeRevealElement(section);
      });
    };

    const heroSection = document.getElementById("hero");
    if (heroSection) {
      heroSection.dataset.motionSection = "fade";
      heroSection.dataset.motionVisible = "true";

      const heroWords = Array.from(
        heroSection.querySelectorAll<HTMLElement>("[data-hero-word]")
      );
      const heroItems = Array.from(
        heroSection.querySelectorAll<HTMLElement>("[data-hero-item]")
      );

      heroWords.forEach((word) => {
        word.dataset.motionVisible = "true";
        animatedElements.add(word);
      });
      heroItems.forEach((item) => {
        item.dataset.motionVisible = "true";
        animatedElements.add(item);
      });

      if (heroWords.length > 0) {
        gsap.fromTo(
          heroWords,
          { yPercent: 105, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.68,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "opacity,transform,visibility",
          }
        );
      }

      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 16, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.52,
            delay: 0.22,
            ease: "power2.out",
            stagger: 0.08,
            clearProps: "opacity,transform,visibility",
          }
        );
      }
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const element = entry.target as HTMLElement;
          currentObserver.unobserve(element);
          element.removeAttribute("data-motion-queued");

          if (element.dataset.motionSection) {
            element.dataset.motionVisible = "true";
            observeSectionContents(element);
            animate(
              [element],
              () => {
                element.dataset.motionVisible = "true";
              },
              0,
              resolveMotionStyle(element.dataset.motionSection),
              0.56
            );
            return;
          }

          if (element.dataset.motionReveal === "stagger") {
            const children = Array.from(element.children).filter(
              (child): child is HTMLElement => child instanceof HTMLElement
            );
            animate(
              children,
              () => markVisible(element),
              0.055
            );
            return;
          }

          animate([element], () => markVisible(element));
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    observeSections(document);
    document
      .querySelectorAll<HTMLElement>("[data-motion-reveal]")
      .forEach((element) => observeRevealElement(element));
    observeTextElements(document);

    document.documentElement.dataset.motionReady = "true";

    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;

          observeSections(node);

          if (node.dataset.motionSection) {
            observeRevealElement(node, true);
          }

          if (node.matches("[data-motion-reveal]")) {
            observeRevealElement(node, true);
          }

          node
            .querySelectorAll<HTMLElement>("[data-motion-section]")
            .forEach((element) => observeRevealElement(element, true));
          node
            .querySelectorAll<HTMLElement>("[data-motion-reveal]")
            .forEach((element) => observeRevealElement(element, true));

          const staggerParent =
            node.parentElement?.closest<HTMLElement>(
              '[data-motion-reveal="stagger"]'
            );
          if (
            staggerParent?.dataset.motionVisible === "true" &&
            node.parentElement === staggerParent
          ) {
            animate([node], () => markVisible(node));
          }

          observeTextElements(node);
        });
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    const stopForReducedMotion = () => {
      if (!motionPreference.matches) return;
      observer.disconnect();
      mutationObserver.disconnect();

      const elements = Array.from(animatedElements);
      if (elements.length > 0) {
        gsap.killTweensOf(elements);
        gsap.set(elements, { clearProps: "opacity,transform,visibility" });
      }
      clearQueuedElements();
      delete document.documentElement.dataset.motionReady;
    };

    motionPreference.addEventListener("change", stopForReducedMotion);

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      motionPreference.removeEventListener("change", stopForReducedMotion);

      const elements = Array.from(animatedElements);
      if (elements.length > 0) {
        gsap.killTweensOf(elements);
        gsap.set(elements, { clearProps: "opacity,transform,visibility" });
      }
      clearQueuedElements();
      delete document.documentElement.dataset.motionReady;
    };
  }, []);

  return null;
}
