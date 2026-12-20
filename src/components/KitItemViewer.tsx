"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useDesktopEffects } from "@/lib/useDesktopEffects";
import { cn } from "@/lib/cn";
import type { KitItem } from "@/data/eventConfig";
import { Medal, FileCheck, ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react";

const TceMedal3D = dynamic(
  () => import("./TceMedal3D").then((mod) => mod.TceMedal3D),
  { ssr: false }
);
const CertificatePreview = dynamic(
  () => import("./CertificatePreview").then((mod) => mod.CertificatePreview),
  { ssr: false }
);

const DISPOSE_DELAY_MS = 5000;

const KIT_ICONS: Record<string, LucideIcon> = {
  medal: Medal,
  ecert: FileCheck,
};

interface KitItemViewerProps {
  items: KitItem[];
}

export function KitItemViewer({ items }: KitItemViewerProps) {
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "");
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const enabled = useDesktopEffects();
  const [previewInRange, setPreviewInRange] = useState(false);
  const [hasEnteredPreview, setHasEnteredPreview] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const selected = items.find((i) => i.id === selectedId) ?? items[0];
  const SelectedIcon = KIT_ICONS[selected?.id ?? ""] ?? Medal;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!("IntersectionObserver" in window)) {
      // Keep the static medal and allow an explicitly selected certificate.
      const fallbackFrame = requestAnimationFrame(() => setPreviewInRange(true));
      return () => cancelAnimationFrame(fallbackFrame);
    }

    let inRange: boolean | undefined;
    let disposeTimer: number | undefined;

    function updateMedal() {
      window.clearTimeout(disposeTimer);
      if (!enabled) {
        setHasEnteredPreview(false);
      } else if (inRange) {
        setHasEnteredPreview(true);
      } else {
        // Pause immediately, but keep resources for quick scroll reversals.
        disposeTimer = window.setTimeout(() => setHasEnteredPreview(false), DISPOSE_DELAY_MS);
      }
    }

    const observer = new IntersectionObserver((entries) => {
      const next = entries[entries.length - 1].isIntersecting;
      if (next === inRange) return;
      inRange = next;
      setPreviewInRange(inRange);
      updateMedal();
    }, { rootMargin: "300px" });
    observer.observe(container);
    return () => {
      window.clearTimeout(disposeTimer);
      observer.disconnect();
    };
  }, [enabled]);

  useEffect(() => {
    const track = mobileTrackRef.current;
    if (!track || !("IntersectionObserver" in window)) return;

    const slides = Array.from(track.querySelectorAll<HTMLElement>("[data-kit-slide]"));
    if (slides.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idx = Number((entry.target as HTMLElement).dataset.kitSlide);
          if (!Number.isNaN(idx)) setMobileActiveIndex(idx);
        }
      },
      { root: track, threshold: 0.6 }
    );

    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [items.length]);

  return (
    <div ref={containerRef}>
      {/* Mobile swipe carousel */}
      <div className="md:hidden">
        <div
          ref={mobileTrackRef}
          aria-label="Rider kit items — swipe horizontally to view"
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 scrollbar-hide"
        >
          {items.map((item, index) => {
            const ItemIcon = KIT_ICONS[item.id] ?? Medal;

            return (
              <div
                key={item.id}
                data-kit-slide={index}
                className="w-full shrink-0 snap-center"
              >
                <div className="relative h-72 w-full">
                  {item.id === "medal" ? (
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      width={576}
                      height={576}
                      sizes="288px"
                      className="mx-auto h-full w-auto max-w-full object-contain"
                    />
                  ) : item.id === "ecert" && previewInRange ? (
                    <div className="relative z-10 h-full w-full">
                      <CertificatePreview />
                    </div>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-4">
                      <ItemIcon size={64} className="text-muted" aria-hidden="true" />
                      <p className="text-base font-semibold text-muted">{item.name}</p>
                    </div>
                  )}
                </div>

                <div className="mt-6">
                  <h3 className="mb-2 text-xl font-light text-foreground">{item.name}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-muted">{item.description}</p>
                  <p className="text-xs text-muted">
                    <span className="font-semibold text-foreground">Ride options: </span>
                    {item.includedInCategories.join(", ")}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {items.length > 1 && (
          <div className="mt-5 flex items-center justify-center gap-3" aria-hidden="true">
            <ChevronLeft
              size={18}
              className={cn(
                "transition-colors duration-200 motion-reduce:transition-none",
                mobileActiveIndex > 0
                  ? "swipe-nudge-left text-forest-green"
                  : "text-border"
              )}
            />
            <div className="flex items-center gap-2">
              {items.map((item, index) => (
                <span
                  key={item.id}
                  className={cn(
                    "h-2 rounded-full transition-[width,background-color] duration-200 motion-reduce:transition-none",
                    mobileActiveIndex === index
                      ? "w-6 bg-forest-green"
                      : "w-2 bg-border"
                  )}
                />
              ))}
            </div>
            <ChevronRight
              size={18}
              className={cn(
                "transition-colors duration-200 motion-reduce:transition-none",
                mobileActiveIndex < items.length - 1
                  ? "swipe-nudge-right text-forest-green"
                  : "text-border"
              )}
            />
          </div>
        )}
      </div>

      {/* Desktop preview + selector cards */}
      <div className="hidden min-w-0 items-start gap-8 md:grid md:grid-cols-[minmax(0,1fr)_auto]">
        {/* Large preview */}
        <div className="min-w-0">
          <div className="h-96 w-full">
            {selected?.id === "medal" ? (
              <div key="medal" className="kit-preview-enter relative z-10 h-full w-full has-[canvas]:[&>img]:hidden">
                <Image
                  src={selected.imageUrl}
                  alt={selected.name}
                  width={576}
                  height={576}
                  sizes="384px"
                  className="absolute inset-0 mx-auto h-full w-auto max-w-full object-contain"
                />
                {enabled && hasEnteredPreview && <TceMedal3D active={previewInRange} />}
              </div>
            ) : selected?.id === "ecert" && previewInRange ? (
              <div key="ecert" className="kit-preview-enter relative z-10 h-full w-full">
                <CertificatePreview />
              </div>
            ) : (
              <div
                key={selected?.id}
                className="kit-preview-enter relative z-10 flex flex-col items-center justify-center gap-4"
              >
                <SelectedIcon size={64} className="text-muted" aria-hidden="true" />
                <p className="text-base font-semibold text-muted">{selected?.name}</p>
              </div>
            )}
          </div>

          {/* Detail */}
          {selected && (
            <div
              key={selected.id}
              className="panel-switch-enter mt-6"
            >
              <h3 className="mb-2 text-xl font-light text-foreground">{selected.name}</h3>
              <p className="mb-4 text-sm leading-relaxed text-muted">{selected.description}</p>
              <p className="text-xs text-muted">
                <span className="font-semibold text-foreground">Ride options: </span>
                {selected.includedInCategories.join(", ")}
              </p>
            </div>
          )}
        </div>

        {/* Item selector */}
        <div
          className="flex flex-col gap-3"
          role="listbox"
          aria-label="Kit items"
        >
          {items.map((item) => {
            const Icon = KIT_ICONS[item.id] ?? Medal;
            const isSelected = selectedId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                aria-label={item.name}
                title={item.name}
                onClick={() => setSelectedId(item.id)}
                className={cn(
                  "group flex size-16 items-center justify-center rounded-2xl border",
                  "cursor-pointer motion-safe:transition-[background-color,border-color,color,box-shadow,transform] motion-safe:duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2",
                  isSelected
                    ? "border-forest-green bg-forest-green text-white shadow-card"
                    : "border-border bg-white text-forest-green hover:border-forest-green/40 hover:bg-primary-tint"
                )}
              >
                <Icon
                  size={24}
                  strokeWidth={1.9}
                  aria-hidden="true"
                  className="motion-safe:transition-transform motion-safe:duration-200 group-hover:scale-110"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
