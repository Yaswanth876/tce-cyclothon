"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/cn";
import type { KitItem } from "@/data/eventConfig";
import { Shirt, Medal, FileCheck, type LucideIcon } from "lucide-react";
import { CertificatePreview } from "./CertificatePreview";

const KIT_ICONS: Record<string, LucideIcon> = {
  jersey: Shirt,
  medal: Medal,
  ecert: FileCheck,
};

function PreviewPlaceholder({
  Icon,
  label,
}: {
  Icon: LucideIcon;
  label: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${label} preview`}
      className="flex h-full w-full flex-col items-center justify-center gap-3 text-muted"
    >
      <Icon size={40} aria-hidden="true" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

const DynamicTshirtPreview = dynamic(
  () => import("./TceCyclothonTshirt3D"),
  {
    ssr: false,
    loading: () => <PreviewPlaceholder Icon={Shirt} label="Cyclothon jersey" />,
  }
);

const DynamicMedalPreview = dynamic(
  () => import("./TceMedal3D").then((module) => module.TceMedal3D),
  {
    ssr: false,
    loading: () => <PreviewPlaceholder Icon={Medal} label="Finisher medal" />,
  }
);

interface KitItemViewerProps {
  items: KitItem[];
}

export function KitItemViewer({ items }: KitItemViewerProps) {
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "");
  const [previewInRange, setPreviewInRange] = useState(false);
  const [hasEnteredPreview, setHasEnteredPreview] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const selected = items.find((i) => i.id === selectedId) ?? items[0];
  const SelectedIcon = KIT_ICONS[selected?.id ?? ""] ?? Shirt;

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;

    if (!("IntersectionObserver" in window)) {
      const fallbackFrame = requestAnimationFrame(() => {
        setPreviewInRange(true);
        setHasEnteredPreview(true);
      });
      return () => cancelAnimationFrame(fallbackFrame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setPreviewInRange(entry.isIntersecting);
        if (entry.isIntersecting) setHasEnteredPreview(true);
      },
      { rootMargin: "180px 0px" }
    );

    observer.observe(preview);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid min-w-0 gap-8 items-start md:grid-cols-[minmax(0,1fr)_auto]">
      {/* Large preview */}
      <div className="min-w-0">
        <div
          ref={previewRef}
          data-motion-surface
          className="ui-card relative flex h-72 items-center justify-center overflow-hidden md:h-96"
        >
          {selected?.id === "jersey" && hasEnteredPreview ? (
            <div key="jersey" className="w-full h-full relative z-10">
              <DynamicTshirtPreview active={previewInRange} />
            </div>
          ) : selected?.id === "medal" && hasEnteredPreview ? (
            <div key="medal" className="w-full h-full relative z-10">
              <DynamicMedalPreview active={previewInRange} />
            </div>
          ) : selected?.id === "ecert" && previewInRange ? (
            <div key="ecert" className="w-full h-full relative z-10">
              <CertificatePreview />
            </div>
          ) : (
            <div
              key={selected?.id}
              data-motion-reveal="fade"
              className="relative z-10 flex flex-col items-center justify-center gap-4"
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
            data-motion-reveal="fade"
            className="mt-6"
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
          const Icon = KIT_ICONS[item.id] ?? Shirt;
          return (
            <button
              key={item.id}
              role="option"
              aria-selected={selectedId === item.id}
              onClick={() => setSelectedId(item.id)}
              className={cn(
                "ui-selectable-card shrink-0 w-20 h-20 md:w-24 md:h-24 flex flex-col gap-1 text-center",
                "motion-safe:transition-all motion-safe:duration-200",
                "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                selectedId === item.id
                  ? "ring-1 ring-primary shadow-sm"
                  : ""
              )}
            >
              <Icon
                size={22}
                className={selectedId === item.id ? "text-forest-green" : "text-muted"}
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
