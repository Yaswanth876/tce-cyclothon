"use client";

import { useEffect } from "react";
import gsap from "gsap";

const TEXT_TAG_SELECTOR = ":is(h1, h2, h3, h4, p)";
const TEXT_SELECTOR = `main ${TEXT_TAG_SELECTOR}, footer ${TEXT_TAG_SELECTOR}`;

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

    const animate = (
      elements: HTMLElement[],
      onComplete: () => void,
      stagger = 0
    ) => {
      if (elements.length === 0) {
        onComplete();
        return;
      }

      elements.forEach((element) => animatedElements.add(element));
      gsap.fromTo(
        elements,
        { autoAlpha: 0, y: window.innerWidth < 640 ? 10 : 14 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.44,
          ease: "power2.out",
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

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const element = entry.target as HTMLElement;
          currentObserver.unobserve(element);
          element.removeAttribute("data-motion-queued");

          if (element.dataset.motionReveal === "stagger") {
            const children = Array.from(element.children).filter(
              (child): child is HTMLElement => child instanceof HTMLElement
            );
            animate(
              children,
              () => {
                element.dataset.motionVisible = "true";
              },
              0.045
            );
            return;
          }

          animate([element], () => {
            element.dataset.motionVisible = "true";
          });
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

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

      const revealParent =
        element.parentElement?.closest<HTMLElement>("[data-motion-reveal]");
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
          element.closest("[data-motion-reveal]") ||
          element.closest('[aria-hidden="true"]') ||
          element.classList.contains("sr-only")
        ) {
          return;
        }

        element.dataset.motionReveal = "text";
        observeRevealElement(element, true);
      });
    };

    document
      .querySelectorAll<HTMLElement>("[data-motion-reveal]")
      .forEach((element) => observeRevealElement(element));
    observeTextElements(document);

    document.documentElement.dataset.motionReady = "true";

    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;

          if (node.matches("[data-motion-reveal]")) {
            observeRevealElement(node, true);
          }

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
            animate([node], () => {
              node.dataset.motionVisible = "true";
            });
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
