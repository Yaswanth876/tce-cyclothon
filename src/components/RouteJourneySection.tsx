"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bike, Flag } from "lucide-react";
import { ROUTE_CHECKPOINTS } from "@/data/routeJourneyData";

gsap.registerPlugin(ScrollTrigger);

// Organic winding desktop/tablet SVG path (viewBox: 0 0 1000 620)
const DESKTOP_PATH =
  "M 500 36 C 240 50, 180 140, 340 185 C 540 240, 820 205, 790 295 C 760 385, 220 340, 210 435 C 200 520, 620 500, 740 555 C 790 578, 620 595, 500 595";

// Narrower winding vertical mobile SVG path (viewBox: 0 0 360 760)
const MOBILE_PATH =
  "M 180 30 C 70 70, 65 165, 180 205 C 295 245, 295 340, 180 385 C 65 430, 65 525, 180 570 C 275 605, 260 690, 180 730";

export function RouteJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopPathRef = useRef<SVGPathElement>(null);
  const desktopIndicatorRef = useRef<SVGGElement>(null);
  const mobilePathRef = useRef<SVGPathElement>(null);
  const mobileIndicatorRef = useRef<SVGGElement>(null);
  const finishBadgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    // Desktop & Tablet: Pinned scroll-driven route journey
    mm.add(
      {
        isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isTablet: "(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean; isTablet: boolean };
        const path = desktopPathRef.current;
        const indicator = desktopIndicatorRef.current;
        if (!path || !indicator) return;

        const totalLength = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: totalLength,
          strokeDashoffset: totalLength * (1 - ROUTE_CHECKPOINTS[0].progressAt),
        });

        // Position checkpoint markers & labels directly along the SVG path
        const markerEls = section.querySelectorAll<SVGGElement>("[data-desktop-marker]");
        const cardEls = section.querySelectorAll<HTMLDivElement>("[data-desktop-card]");

        ROUTE_CHECKPOINTS.forEach((cp, idx) => {
          const pt = path.getPointAtLength(cp.progressAt * totalLength);
          const marker = markerEls[idx];
          if (marker) {
            marker.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
          }
          const card = cardEls[idx];
          if (card) {
            const topPct = (pt.y / 620) * 100;
            const leftPct = (pt.x / 1000) * 100;
            card.style.top = `${topPct.toFixed(2)}%`;
            if (cp.side === "left") {
              card.style.right = `${(100 - leftPct + 4).toFixed(2)}%`;
              card.style.left = "auto";
            } else {
              card.style.left = `${(leftPct + 4).toFixed(2)}%`;
              card.style.right = "auto";
            }
          }
        });

        const startPt = path.getPointAtLength(ROUTE_CHECKPOINTS[0].progressAt * totalLength);
        indicator.setAttribute("transform", `translate(${startPt.x.toFixed(1)}, ${startPt.y.toFixed(1)})`);

        const progressState = { value: ROUTE_CHECKPOINTS[0].progressAt };

        const updateScene = (p: number) => {
          const clamped = Math.max(0, Math.min(1, p));
          const pt = path.getPointAtLength(clamped * totalLength);
          indicator.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);

          ROUTE_CHECKPOINTS.forEach((cp, idx) => {
            const isVisited = clamped >= cp.progressAt - 0.02;
            const isActive =
              clamped >= cp.progressAt - 0.04 &&
              (idx === ROUTE_CHECKPOINTS.length - 1 ||
                clamped < ROUTE_CHECKPOINTS[idx + 1].progressAt - 0.04);

            const marker = markerEls[idx];
            const card = cardEls[idx];
            if (marker) {
              marker.setAttribute("data-active", isActive ? "true" : "false");
              marker.setAttribute("data-visited", isVisited ? "true" : "false");
            }
            if (card) {
              card.setAttribute("data-active", isActive ? "true" : "false");
              card.setAttribute("data-visited", isVisited ? "true" : "false");
            }
          });

          if (finishBadgeRef.current) {
            const showFinish = clamped >= 0.9;
            finishBadgeRef.current.style.opacity = showFinish ? "1" : "0";
            finishBadgeRef.current.style.transform = showFinish
              ? "translateY(0px) scale(1)"
              : "translateY(10px) scale(0.95)";
          }
        };

        updateScene(ROUTE_CHECKPOINTS[0].progressAt);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: isDesktop ? "+=220%" : "+=160%",
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          path,
          {
            strokeDashoffset: 0,
            ease: "none",
            duration: 1,
          },
          0
        ).to(
          progressState,
          {
            value: 1,
            ease: "none",
            duration: 1,
            onUpdate: () => updateScene(progressState.value),
          },
          0
        );
      }
    );

    // Mobile: Narrower winding vertical route with lightweight non-pinned scrub
    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      const path = mobilePathRef.current;
      const indicator = mobileIndicatorRef.current;
      if (!path || !indicator) return;

      const totalLength = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: totalLength,
        strokeDashoffset: totalLength * (1 - ROUTE_CHECKPOINTS[0].progressAt),
      });

      const markerEls = section.querySelectorAll<SVGGElement>("[data-mobile-marker]");
      ROUTE_CHECKPOINTS.forEach((cp, idx) => {
        const pt = path.getPointAtLength(cp.progressAt * totalLength);
        const marker = markerEls[idx];
        if (marker) {
          marker.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
        }
      });

      const progressState = { value: ROUTE_CHECKPOINTS[0].progressAt };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 65%",
          end: "bottom 75%",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      tl.to(path, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0).to(
        progressState,
        {
          value: 1,
          ease: "none",
          duration: 1,
          onUpdate: () => {
            const pt = path.getPointAtLength(progressState.value * totalLength);
            indicator.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
          },
        },
        0
      );
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="route-journey"
      aria-label="The Cyclothon Route Journey"
      className="relative z-20 w-full overflow-hidden bg-white text-foreground py-16 md:py-20"
    >
      {/* Subtle ambient green glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-emerald-400/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-tint px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-primary mb-3">
            <Bike size={14} className="text-primary" />
            <span>Scroll to Ride the Course</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-foreground">
            THE ROUTE
          </h2>
        </div>

        {/* DESKTOP & TABLET WINDING ROUTE */}
        <div className="hidden md:block relative w-full h-[620px]">
          <svg
            viewBox="0 0 1000 620"
            className="w-full h-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <filter id="route-neon-glow" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#22C55E" floodOpacity="0.65" />
                <feDropShadow dx="0" dy="0" stdDeviation="2" floodColor="#4C9F38" floodOpacity="0.9" />
              </filter>
            </defs>

            {/* Faint dotted upcoming route */}
            <path
              d={DESKTOP_PATH}
              stroke="rgba(17,17,17,0.16)"
              strokeWidth="2.5"
              strokeDasharray="6 10"
              strokeLinecap="round"
            />

            {/* Illuminated progressive glowing green route */}
            <path
              ref={desktopPathRef}
              d={DESKTOP_PATH}
              stroke="#4C9F38"
              strokeWidth="4"
              strokeLinecap="round"
              filter="url(#route-neon-glow)"
            />

            {/* Checkpoint circular markers */}
            {ROUTE_CHECKPOINTS.map((cp) => (
              <g
                key={cp.id}
                data-desktop-marker={cp.id}
                className="transition-transform duration-300 [&[data-active='true']_circle.ring-outer]:scale-150 [&[data-active='true']_circle.ring-outer]:opacity-100 [&[data-visited='true']_circle.dot-core]:fill-[#4C9F38]"
              >
                <circle
                  className="ring-outer transition-all duration-300 opacity-35"
                  r="14"
                  fill="rgba(76, 159, 56, 0.16)"
                  stroke="#4C9F38"
                  strokeWidth="1.5"
                />
                <circle
                  className="dot-core transition-colors duration-300"
                  r="6"
                  fill="rgba(17,17,17,0.28)"
                />
              </g>
            ))}

            {/* Glowing green cyclist-position indicator */}
            <g ref={desktopIndicatorRef}>
              <circle r="18" fill="rgba(34, 197, 94, 0.24)" />
              <circle r="8" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" filter="url(#route-neon-glow)" />
            </g>
          </svg>

          {/* Alternating Left/Right Checkpoint Content */}
          {ROUTE_CHECKPOINTS.map((cp) => (
            <div
              key={cp.id}
              data-desktop-card={cp.id}
              className="absolute -translate-y-1/2 max-w-[270px] lg:max-w-[310px] transition-all duration-500 opacity-35 [&[data-visited='true']]:opacity-75 [&[data-active='true']]:opacity-100 [&[data-active='true']]:scale-[1.03]"
              style={{
                textAlign: cp.side === "left" ? "right" : "left",
              }}
            >
              <div
                className={`inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-primary mb-1 ${
                  cp.side === "left" ? "flex-row-reverse" : ""
                }`}
              >
                <span className="font-bold text-primary">{cp.number}</span>
                <span className="text-foreground/30">•</span>
                <span>{cp.distance}</span>
              </div>
              <h3 className="text-xl lg:text-2xl font-black tracking-tight text-foreground">
                {cp.title}
              </h3>
              <p className="mt-1 text-xs lg:text-sm text-muted leading-relaxed">
                {cp.description}
              </p>
            </div>
          ))}

          {/* FINISH celebration pill */}
          <div
            ref={finishBadgeRef}
            className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary-tint px-5 py-2 text-xs font-mono font-bold uppercase tracking-widest text-primary shadow-lg shadow-primary/15 transition-all duration-500 opacity-0"
          >
            <Flag size={14} className="text-primary" />
            <span>FINISH · 20 KM COMPLETE</span>
          </div>
        </div>

        {/* MOBILE WINDING VERTICAL ROUTE */}
        <div className="md:hidden relative w-full py-4">
          <div className="relative mx-auto max-w-sm">
            <svg
              viewBox="0 0 360 760"
              className="w-full h-auto overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              <path
                d={MOBILE_PATH}
                stroke="rgba(17,17,17,0.16)"
                strokeWidth="2"
                strokeDasharray="5 8"
                strokeLinecap="round"
              />
              <path
                ref={mobilePathRef}
                d={MOBILE_PATH}
                stroke="#4C9F38"
                strokeWidth="3.5"
                strokeLinecap="round"
                filter="url(#route-neon-glow)"
              />
              {ROUTE_CHECKPOINTS.map((cp) => (
                <g key={cp.id} data-mobile-marker={cp.id}>
                  <circle r="11" fill="rgba(76, 159, 56, 0.16)" stroke="#4C9F38" strokeWidth="1.5" />
                  <circle r="5" fill="#4C9F38" />
                </g>
              ))}
              <g ref={mobileIndicatorRef}>
                <circle r="14" fill="rgba(34, 197, 94, 0.25)" />
                <circle r="6" fill="#22C55E" stroke="#FFFFFF" strokeWidth="1.5" />
              </g>
            </svg>

            {/* Mobile readable checkpoint list */}
            <div className="mt-6 space-y-4">
              {ROUTE_CHECKPOINTS.map((cp) => (
                <div
                  key={cp.id}
                  className="rounded-xl border border-border bg-zinc-50/80 p-4"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-primary mb-1">
                    <span>
                      {cp.number} · {cp.category}
                    </span>
                    <span>{cp.distance}</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{cp.title}</h3>
                  <p className="mt-1 text-xs text-muted leading-relaxed">
                    {cp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
