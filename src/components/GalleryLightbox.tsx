"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, type PointerEvent } from "react";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import type { GalleryPhoto } from "@/data/galleryData";
import { useModalDialog } from "@/lib/useModalDialog";

interface GalleryLightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number;
  opener: HTMLButtonElement | null;
  onClose: () => void;
  onNavigate: (photo: GalleryPhoto) => void;
}

type Drag = {
  id: number;
  x: number;
  y: number;
  axis?: "x" | "y";
};

const control = "grid size-12 shrink-0 place-items-center rounded-full bg-deep-green/95 text-white hover:bg-forest-green focus-visible:outline-white";

export function GalleryLightbox({
  photos,
  currentIndex,
  opener,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const { dialog, trapTab } = useModalDialog(opener);
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const animation = useRef<Animation | null>(null);
  const photo = photos[currentIndex];
  const adjacent = (offset: number) =>
    photos[(currentIndex + offset + photos.length) % photos.length];

  useLayoutEffect(() => {
    const element = rail.current;
    return () => {
      animation.current?.cancel();
      animation.current = null;
      drag.current = null;
      if (element) element.style.transform = "";
    };
  }, [currentIndex]);

  function settle(step: number, dismiss = false) {
    const element = rail.current;
    if (!element || animation.current) return;
    drag.current = null;

    const finish = () => {
      if (dismiss) onClose();
      else if (step) onNavigate(adjacent(step));
      else {
        element.style.transform = "";
        animation.current?.cancel();
        animation.current = null;
      }
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    const end = dismiss ? "translateY(100vh)" : `translateX(${-step * 100}%)`;
    const slide = element.animate(
      [{ transform: element.style.transform || "translateX(0)" }, { transform: end }],
      { duration: 220, easing: "ease-out", fill: "forwards" }
    );
    animation.current = slide;
    slide.onfinish = finish;
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || animation.current) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId || !rail.current) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (!gesture.axis && Math.max(Math.abs(dx), Math.abs(dy)) > 6) {
      gesture.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }
    if (gesture.axis === "x") rail.current.style.transform = `translate3d(${dx}px,0,0)`;
    if (gesture.axis === "y") rail.current.style.transform = `translate3d(0,${Math.max(0, dy)}px,0)`;
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    const change = gesture.axis === "x" && Math.abs(dx) > 50;
    settle(change ? -Math.sign(dx) : 0, gesture.axis === "y" && dy > 80);
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="photo-title"
      aria-describedby="photo-caption"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        trapTab(event);
        if (event.key === "ArrowLeft") settle(-1);
        if (event.key === "ArrowRight") settle(1);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden overscroll-none bg-deep-green/95 p-0 text-white backdrop:bg-deep-green open:flex open:flex-col"
    >
      <div className="flex shrink-0 items-center justify-between px-4 pt-[calc(0.5rem+env(safe-area-inset-top))] pb-2 sm:px-6">
        <span className="inline-flex items-center gap-2 text-sm font-medium tabular-nums">
          <Camera size={16} aria-hidden="true" />
          {currentIndex + 1} / {photos.length}
        </span>
        <button type="button" onClick={onClose} className={control} aria-label="Close photo preview">
          <X size={28} aria-hidden="true" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div
          className="h-full touch-none select-none"
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={release}
          onPointerCancel={() => settle(0)}
        >
          {/* Eager neighbours share the same responsive sources when moved into view. */}
          <div ref={rail} className="pointer-events-none relative h-full">
            {[-1, 0, 1].map((offset) => {
              const item = adjacent(offset);
              return (
                <div
                  key={item.id}
                  aria-hidden={offset !== 0}
                  className="absolute inset-0"
                  style={{ transform: `translateX(${offset * 100}%)` }}
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.subtitle}
                    fill
                    sizes="100vw"
                    loading="eager"
                    fetchPriority={offset ? "low" : "auto"}
                    draggable={false}
                    className="object-contain"
                  />
                </div>
              );
            })}
          </div>
        </div>
        <button
          type="button"
          onClick={() => settle(-1)}
          className={`${control} absolute top-1/2 left-2 -translate-y-1/2 sm:left-6`}
          aria-label="Previous photo"
        >
          <ChevronLeft size={30} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => settle(1)}
          className={`${control} absolute top-1/2 right-2 -translate-y-1/2 sm:right-6`}
          aria-label="Next photo"
        >
          <ChevronRight size={30} aria-hidden="true" />
        </button>
      </div>

      <div aria-live="polite" className="mt-3 max-h-[30dvh] shrink-0 overflow-y-auto overscroll-contain rounded-t-3xl bg-deep-green px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:text-center">
        <h2 id="photo-title" className="text-base font-semibold">{photo.title}</h2>
        <p id="photo-caption" className="mx-auto mt-1 max-w-2xl text-sm text-white/80">{photo.caption}</p>
      </div>
    </dialog>
  );
}
