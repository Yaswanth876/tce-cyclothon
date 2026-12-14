"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Camera,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { GALLERY_PHOTOS, GalleryPhoto } from "@/data/galleryData";
import { GalleryLightbox } from "./GalleryLightbox";
import TargetCursor from "./ui/TargetCursor";

const FILTER_OPTIONS = [
  { id: "all", label: "All photos" },
  { id: "2024", label: "2024" },
  { id: "2020", label: "2020" },
];

const INITIAL_VISIBLE_COUNT = 16;
const LOAD_MORE_INCREMENT = 12;

export function GalleryMasonry() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);
  const [colCount, setColCount] = useState<number>(2);
  const [scrollAnimationAllowed, setScrollAnimationAllowed] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)"
    );
    const lgQuery = window.matchMedia("(min-width: 1024px)");
    const xlQuery = window.matchMedia("(min-width: 1280px)");

    const updateAnimationPreference = () =>
      setScrollAnimationAllowed(mediaQuery.matches);
    const updateColCount = () =>
      setColCount(xlQuery.matches ? 4 : lgQuery.matches ? 3 : 2);

    updateAnimationPreference();
    updateColCount();
    mediaQuery.addEventListener("change", updateAnimationPreference);
    lgQuery.addEventListener("change", updateColCount);
    xlQuery.addEventListener("change", updateColCount);
    return () => {
      mediaQuery.removeEventListener("change", updateAnimationPreference);
      lgQuery.removeEventListener("change", updateColCount);
      xlQuery.removeEventListener("change", updateColCount);
    };
  }, []);

  // Filtered photos based on active category
  const filteredPhotos = useMemo(() => {
    if (activeFilter === "all") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.year === activeFilter);
  }, [activeFilter]);

  // Progressive reveal / Load more
  const displayedPhotos = useMemo(() => {
    return filteredPhotos.slice(0, visibleCount);
  }, [filteredPhotos, visibleCount]);

  // Fixed column buckets so Load More appends without rebalancing existing columns.
  const photoColumns = useMemo(() => {
    const buckets: GalleryPhoto[][] = Array.from({ length: colCount }, () => []);
    displayedPhotos.forEach((photo, index) => {
      buckets[index % colCount].push(photo);
    });
    return buckets;
  }, [displayedPhotos, colCount]);

  const hasMore = visibleCount < filteredPhotos.length;
  const remainingCount = Math.max(0, filteredPhotos.length - visibleCount);

  // Lightbox index calculations
  const selectedIndex = useMemo(() => {
    if (!selectedPhoto) return -1;
    return filteredPhotos.findIndex((p) => p.id === selectedPhoto.id);
  }, [selectedPhoto, filteredPhotos]);

  // Keep the decorative scroll choreography off small screens.
  useEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl || !scrollAnimationAllowed) return;

    let lastScrollY = window.scrollY;
    let scrollDir: "down" | "up" = "down";
    let hasUserScrolled = false;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const diff = currentY - lastScrollY;
      if (Math.abs(diff) >= 2) {
        hasUserScrolled = true;
        scrollDir = diff > 0 ? "down" : "up";
        lastScrollY = currentY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Track which wrappers are currently on-screen to avoid re-triggering
    const visibleWrappers = new WeakSet<HTMLElement>();

    // Mark wrappers that are ALREADY in the viewport on initial load
    // so they stay completely stable and never glitch while stationary
    const allWrappers = gridEl.querySelectorAll<HTMLElement>("[data-slot-wrapper='true']");
    allWrappers.forEach((wrapper) => {
      const rect = wrapper.getBoundingClientRect();
      if (rect.top < window.innerHeight + 50 && rect.bottom > -50) {
        visibleWrappers.add(wrapper);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        // 1. Elements leaving the screen (past rootMargin buffer):
        entries.forEach((entry) => {
          const wrapper = entry.target as HTMLElement;
          if (!entry.isIntersecting && visibleWrappers.has(wrapper)) {
            visibleWrappers.delete(wrapper);
            const card = wrapper.querySelector<HTMLElement>(".gallery-slot-card");
            if (card) {
              card.classList.remove("slot-entering-down", "slot-entering-up");
            }
          }
        });

        // 2. Elements entering the screen:
        // Only trigger placement animation if the user has actually scrolled!
        if (!hasUserScrolled) return;

        const enteringWrappers = entries
          .filter(
            (entry) =>
              entry.isIntersecting &&
              !visibleWrappers.has(entry.target as HTMLElement)
          )
          .map((entry) => entry.target as HTMLElement);

        if (enteringWrappers.length === 0) return;

        // Sort in reading order according to scroll direction
        enteringWrappers.sort((a, b) => {
          const dirMult = scrollDir === "down" ? 1 : -1;
          return (a.offsetTop - b.offsetTop) * dirMult || a.offsetLeft - b.offsetLeft;
        });

        const cols = colCount;
        const spread =
          cols === 4 ? [-70, -25, 25, 70] : cols === 3 ? [-45, 0, 45] : [-30, 30];
        const baseY = cols === 2 ? 120 : 180;

        enteringWrappers.forEach((wrapper, index) => {
          visibleWrappers.add(wrapper);
          const card = wrapper.querySelector<HTMLElement>(".gallery-slot-card");
          if (!card) return;

          const colIdx = Math.max(
            0,
            Math.min(cols - 1, Number(wrapper.dataset.colIdx) || 0)
          );

          const xSpread = spread[colIdx] || 0;
          const yOffset = scrollDir === "down" ? baseY : -baseY;
          const delay = Math.min(0.28, index * 0.05);
          const duration = 1.0 + (colIdx % 2) * 0.1;

          card.style.setProperty("--slot-x", `${xSpread}px`);
          card.style.setProperty("--slot-y", `${yOffset}px`);
          card.style.setProperty("--slot-scale", "1.12");
          card.style.setProperty("--slot-del", `${delay.toFixed(2)}s`);
          card.style.setProperty("--slot-dur", `${duration.toFixed(2)}s`);

          card.classList.remove("slot-entering-down", "slot-entering-up");
          requestAnimationFrame(() => {
            card.classList.add(
              scrollDir === "down" ? "slot-entering-down" : "slot-entering-up"
            );
          });
        });
      },
      {
        root: null,
        rootMargin: "40px 0px",
        threshold: 0,
      }
    );

    const onAnimationEnd = (e: AnimationEvent) => {
      const target = e.target;
      if (target instanceof HTMLElement && target.classList.contains("gallery-slot-card")) {
        target.classList.remove("slot-entering-down", "slot-entering-up");
      }
    };
    gridEl.addEventListener("animationend", onAnimationEnd);

    allWrappers.forEach((wrapper) => observer.observe(wrapper));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      gridEl.removeEventListener("animationend", onAnimationEnd);
      observer.disconnect();
    };
  }, [displayedPhotos, scrollAnimationAllowed, colCount]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative w-full border-t border-white/10 bg-deep-green py-section text-white"
    >
      <TargetCursor
        container={sectionRef}
        spinDuration={2}
        hideDefaultCursor
        parallaxOn
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header data-motion-reveal="stagger" className="mb-9 max-w-2xl">
          <p className="mb-3 text-sm font-semibold text-soft-mint">
            TCE Cyclothon archive
          </p>
          <h2
            id="gallery-heading"
            className="text-3xl font-light leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            TCE Cyclothon in photos
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            Browse {GALLERY_PHOTOS.length} photos from 2020 and 2024. Filter by
            year to explore each edition.
          </p>
        </header>

      {/* Filters and count bar */}
      <div
        data-motion-reveal="fade"
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 sm:mb-10"
      >
        <div
          role="group"
          aria-label="Filter photos by edition"
          className="flex flex-wrap gap-x-4 gap-y-1 border-b border-white/15 pb-1 sm:flex-nowrap sm:gap-x-6 sm:pb-0"
        >
          {FILTER_OPTIONS.map((filter) => {
            const isSelected = activeFilter === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setActiveFilter(filter.id);
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
                }}
                className="ui-tab-button ui-tab-button--dark"
              >
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-white/70">
          <Camera size={13} className="text-soft-mint" />
          <span>
            Showing {displayedPhotos.length} of {filteredPhotos.length} photos
          </span>
        </div>
      </div>

      {/* 
        STAGGERED MASONRY GRID WITH BIDIRECTIONAL SLOT-IN PLACEMENT ANIMATION
        Inspired by iamkingsleey.com/designs:
        Multi-column layout with consistent gaps, varying tile heights, 
        and smooth picture insertion into the gap on scroll up & down.
      */}
      <div
        ref={gridRef}
        className="grid grid-cols-2 items-start gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4"
      >
        {photoColumns.map((column, colIdx) => (
          <div key={colIdx} className="flex flex-col gap-3 sm:gap-5">
            {column.map((photo) => (
              <div
                key={photo.id}
                data-slot-wrapper="true"
                data-col-idx={colIdx}
                className="gallery-slot-wrapper relative"
              >
                <button
                  type="button"
                  aria-label={`Open ${photo.title} photo`}
                  data-cursor-label="View"
                  onClick={() => setSelectedPhoto(photo)}
                  className={cn(
                    "cursor-target gallery-slot-card ui-card ui-card--dark ui-card--interactive group relative block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-mint focus-visible:ring-offset-2 focus-visible:ring-offset-deep-green",
                    "select-none"
                  )}
                >
                  {/* Image Frame with intrinsic varying aspect ratio */}
                  <div className={cn("relative w-full min-h-[180px] overflow-hidden", photo.aspectRatio)}>
                    <Image
                      src={photo.imageUrl}
                      alt={photo.subtitle}
                      fill
                      sizes="(max-width: 639px) calc((100vw - 2.75rem) / 2), (max-width: 1023px) calc((100vw - 4rem) / 2), (max-width: 1279px) calc((100vw - 6.5rem) / 3), 289px"
                      loading="lazy"
                      quality={65}
                      className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
                      style={{ objectPosition: photo.objectPosition }}
                    />

                    {/* Shining light sweep on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[150%]"
                    />
                  </div>
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Progressive Load More Controls */}
      <div className="mt-12 flex flex-col items-center justify-center gap-3">
        {hasMore ? (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                setVisibleCount((prev) =>
                  Math.min(prev + LOAD_MORE_INCREMENT, filteredPhotos.length)
                )
              }
              className={cn(
                "inline-flex ui-button ui-button--primary"
              )}
            >
              <span>
                Load more photos (+{Math.min(LOAD_MORE_INCREMENT, remainingCount)})
              </span>
              <ChevronDown size={16} />
            </button>

            <button
              type="button"
              onClick={() => setVisibleCount(filteredPhotos.length)}
              className={cn(
                "inline-flex ui-button ui-button--dark"
              )}
            >
              <span>Show all {filteredPhotos.length}</span>
            </button>
          </div>
        ) : filteredPhotos.length > INITIAL_VISIBLE_COUNT ? (
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-white/70">
              Showing all {filteredPhotos.length} photos
            </span>
            <button
              type="button"
              onClick={() => setVisibleCount(INITIAL_VISIBLE_COUNT)}
              className="inline-flex ui-button ui-button--dark ui-button--small"
            >
              <span>Show fewer</span>
              <ChevronUp size={14} />
            </button>
          </div>
        ) : null}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedPhoto && (
        <GalleryLightbox
          photo={selectedPhoto}
          currentIndex={selectedIndex}
          totalCount={filteredPhotos.length}
          onClose={() => setSelectedPhoto(null)}
          onNavigate={(direction) => {
            const currentIndex = filteredPhotos.findIndex(
              (p) => p.id === selectedPhoto.id
            );
            if (currentIndex === -1) return;
            const nextIndex =
              direction === "next"
                ? (currentIndex + 1) % filteredPhotos.length
                : (currentIndex - 1 + filteredPhotos.length) %
                  filteredPhotos.length;
            setSelectedPhoto(filteredPhotos[nextIndex]);
          }}
        />
      )}
      </div>
    </section>
  );
}
