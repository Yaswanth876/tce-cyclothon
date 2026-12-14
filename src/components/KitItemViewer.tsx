"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { cn } from "@/lib/cn";
import type { KitItem } from "@/data/eventConfig";
import { Medal, FileCheck, type LucideIcon } from "lucide-react";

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
  const [previewInRange, setPreviewInRange] = useState(false);
  const [hasEnteredPreview, setHasEnteredPreview] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const selected = items.find((i) => i.id === selectedId) ?? items[0];
  const SelectedIcon = KIT_ICONS[selected?.id ?? ""] ?? Medal;

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;

    if (!("IntersectionObserver" in window)) {
      // Keep the static medal and allow an explicitly selected certificate.
      const fallbackFrame = requestAnimationFrame(() => setPreviewInRange(true));
      return () => cancelAnimationFrame(fallbackFrame);
    }

    const desktop = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    const { connection } = navigator as Navigator & {
      connection?: EventTarget & { saveData?: boolean };
    };
    let inRange = false;
    let disposeTimer: number | undefined;

    function updateMedal() {
      window.clearTimeout(disposeTimer);
      if (!desktop.matches || connection?.saveData) {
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
    observer.observe(preview);
    desktop.addEventListener("change", updateMedal);
    connection?.addEventListener("change", updateMedal);
    return () => {
      window.clearTimeout(disposeTimer);
      observer.disconnect();
      desktop.removeEventListener("change", updateMedal);
      connection?.removeEventListener("change", updateMedal);
    };
  }, []);

  return (
    <div className="grid min-w-0 gap-8 items-start md:grid-cols-[minmax(0,1fr)_auto]">
      {/* Large preview */}
      <div className="min-w-0">
        <div ref={previewRef} className="h-72 w-full md:h-96">
          {selected?.id === "medal" ? (
            <div key="medal" className="kit-preview-enter relative z-10 h-full w-full has-[canvas]:[&>img]:hidden">
              <Image
                src={selected.imageUrl}
                alt={selected.name}
                width={576}
                height={576}
                sizes="(min-width: 768px) 384px, 288px"
                className="absolute inset-0 mx-auto h-full w-auto max-w-full object-contain"
              />
              {hasEnteredPreview && <TceMedal3D active={previewInRange} />}
            </div>
          ) : selected?.id === "ecert" && previewInRange ? (
            <div key="ecert" className="kit-preview-enter w-full h-full relative z-10">
              <CertificatePreview />
            </div>
          ) : (
            <div
              key={selected?.id}
              className="kit-preview-enter relative z-10 flex flex-col items-center justify-center gap-4"
            >
              <SelectedIcon size={64} className="text-muted" aria-hidden="true" />
              <p className="text-muted text-base font-semibold">{selected?.name}</p>
            </div>
          )}
        </div>

        {/* Detail */}
        {selected && (
          <div
            key={selected.id}
            className="panel-switch-enter mt-6"
          >
            <h3 className="text-xl font-light text-foreground mb-2">{selected.name}</h3>
            <p className="text-muted text-sm leading-relaxed mb-4">{selected.description}</p>
            <p className="text-xs text-muted">
              <span className="font-semibold text-foreground">Ride options: </span>
              {selected.includedInCategories.join(", ")}
            </p>
          </div>
        )}
      </div>

      {/* Thumbnail selector */}
      <div
        className="flex md:flex-col flex-row gap-3 overflow-x-auto md:overflow-x-visible scrollbar-hide"
        role="listbox"
        aria-label="Kit items"
      >
        {items.map((item) => {
          const Icon = KIT_ICONS[item.id] ?? Medal;
          return (
            <button
              key={item.id}
              role="option"
              aria-selected={selectedId === item.id}
              onClick={() => setSelectedId(item.id)}
              className={cn(
                "group ui-selectable-card shrink-0 w-20 h-20 md:w-24 md:h-24 flex flex-col gap-1 text-center",
                "motion-safe:transition-all motion-safe:duration-200",
                "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                selectedId === item.id
                  ? "ring-1 ring-primary shadow-sm"
                  : ""
              )}
            >
              <Icon
                size={22}
                className={cn(
                  "transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none",
                  selectedId === item.id ? "scale-110 text-forest-green" : "text-muted"
                )}
                aria-hidden="true"
              />
              <span
                className={cn(
                  "text-[10px] font-semibold leading-tight px-1",
                  selectedId === item.id ? "text-forest-green" : "text-muted"
                )}
              >
                {item.name.split(" ").slice(0, 2).join(" ")}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
