"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollBuilding() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const svgHostRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const [svgMarkup, setSvgMarkup] = useState<string | null>(null);

  // Load public/bg.svg so its 9 architectural layers
  // (#trees-back, #ground, #left-wing, #right-wing, #tower, #cupola, #hedges, #bushes, #trees-front)
  // can be orchestrated directly without altering its visual identity.
  useEffect(() => {
    let cancelled = false;
    fetch("/bg.svg")
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error("Failed to load bg.svg"))))
      .then((text) => {
        if (cancelled) return;
        const cleaned = text
          .replace(/<metadata[\s\S]*?<\/metadata>/i, "")
          .replace(/<svg([^>]*)>/i, (_, attrs) => {
            const withoutSize = attrs
              .replace(/\swidth="[^"]*"/i, "")
              .replace(/\sheight="[^"]*"/i, "");
            return `<svg${withoutSize} class="w-full h-auto block select-none" aria-hidden="true">`;
          });
        setSvgMarkup(cleaned);
      })
      .catch(() => {
        // Fallback: keep the <img> tag rendered
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const svgHost = svgHostRef.current;
    const backdrop = backdropRef.current;
    if (!section || !stage || !svgHost || !backdrop) return;

    const mm = gsap.matchMedia();

    // Desktop & Tablet: Pinned cinematic scroll-driven architectural journey
    mm.add(
      {
        isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isTablet: "(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean; isTablet: boolean };
        const scrollDistance = isDesktop ? "+=135%" : "+=95%";

        const treesBack = svgHost.querySelector("#trees-back");
        const ground = svgHost.querySelector("#ground");
        const leftWing = svgHost.querySelector("#left-wing");
        const rightWing = svgHost.querySelector("#right-wing");
        const tower = svgHost.querySelector("#tower");
        const cupola = svgHost.querySelector("#cupola");
        const hedges = svgHost.querySelector("#hedges");
        const bushes = svgHost.querySelector("#bushes");
        const treesFront = svgHost.querySelector("#trees-front");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 22%",
            end: scrollDistance,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // 1. Overall building stage subtly approaches & elevates
        tl.to(
          stage,
          {
            scale: isDesktop ? 1.12 : 1.08,
            y: isDesktop ? -28 : -18,
            force3D: true,
            ease: "none",
            duration: 1,
          },
          0
        );

        // 2. Smooth backdrop transition
        tl.fromTo(
          backdrop,
          { opacity: 0 },
          { opacity: 0.85, ease: "power1.inOut", duration: 1 },
          0
        );

        // 3. Layered architectural parallax
        if (treesBack) {
          tl.to(treesBack, { y: 18, scale: 0.98, transformOrigin: "center bottom", force3D: true, duration: 1 }, 0);
        }
        if (ground) {
          tl.to(ground, { y: 12, force3D: true, duration: 1 }, 0);
        }
        if (leftWing) {
          tl.to(leftWing, { x: -12, y: -6, force3D: true, duration: 1 }, 0);
        }
        if (rightWing) {
          tl.to(rightWing, { x: 12, y: -6, force3D: true, duration: 1 }, 0);
        }
        if (tower) {
          tl.to(tower, { y: -16, scale: 1.04, transformOrigin: "center bottom", force3D: true, duration: 1 }, 0);
        }
        if (cupola) {
          tl.to(cupola, { y: -22, scale: 1.06, transformOrigin: "center bottom", force3D: true, duration: 1 }, 0);
        }
        if (hedges) {
          tl.to(hedges, { y: -14, force3D: true, duration: 1 }, 0);
        }
        if (bushes) {
          tl.to(bushes, { y: -20, scale: 1.04, transformOrigin: "center bottom", force3D: true, duration: 1 }, 0);
        }
        if (treesFront) {
          tl.to(treesFront, { y: -32, scale: 1.08, opacity: 0.25, transformOrigin: "center bottom", force3D: true, duration: 1 }, 0);
        }

        // 4. Gentle release fade at the end
        tl.to(
          stage,
          {
            opacity: 0.2,
            ease: "power1.in",
            duration: 0.3,
          },
          0.7
        );
      }
    );

    // Mobile: Simplified, non-pinned scrub so touch scrolling stays natural
    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.to(stage, {
        scale: 1.06,
        y: -14,
        force3D: true,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom top",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
    });

    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshId);
      mm.revert();
    };
  }, [svgMarkup]);

  return (
    <section
      ref={sectionRef}
      aria-label="TCE Campus Architecture"
      className="relative z-10 w-full pointer-events-none select-none shrink-0 -mt-10 sm:-mt-16 md:-mt-22 lg:-mt-28 overflow-hidden"
    >
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-deep-green/40 to-deep-green opacity-0"
      />

      <div ref={stageRef} className="relative w-full will-change-transform">
        <div ref={svgHostRef} className="w-full">
          {svgMarkup ? (
            <div dangerouslySetInnerHTML={{ __html: svgMarkup }} />
          ) : (
            <img
              src="/bg.svg"
              alt="Thiagarajar College of Engineering campus building"
              fetchPriority="high"
              className="w-full h-auto block"
            />
          )}
        </div>
      </div>
    </section>
  );
}
