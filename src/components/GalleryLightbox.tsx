"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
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

const controlButton =
  "grid size-11 shrink-0 place-items-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95";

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
  const closeTimer = useRef<number | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const photo = photos[currentIndex];
  const adjacent = (offset: number) =>
    photos[(currentIndex + offset + photos.length) % photos.length];

  const settleRef = useRef<(step: number, dismiss?: boolean) => void>(() => {});

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        settleRef.current(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        settleRef.current(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (closeTimer.current !== null) {
        window.clearTimeout(closeTimer.current);
      }
    };
  }, []);

  useLayoutEffect(() => {
    const element = rail.current;
    return () => {
      animation.current?.cancel();
      animation.current = null;
      drag.current = null;
      if (element) element.style.transform = "";
    };
  }, [currentIndex]);

  function requestClose() {
    if (closeTimer.current !== null || isClosing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }
    setIsClosing(true);
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null;
      onClose();
    }, 210);
  }

  function settle(step: number, dismiss = false) {
    if (isClosing) return;
    if (dismiss) {
      requestClose();
      return;
    }

    const element = rail.current;
    if (!element || animation.current) return;
    drag.current = null;

    const finish = () => {
      if (step) onNavigate(adjacent(step));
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

    const slide = element.animate(
      [
        { transform: element.style.transform || "translateX(0)" },
        { transform: `translateX(${-step * 100}%)` },
      ],
      { duration: 220, easing: "ease-out", fill: "forwards" }
    );
    animation.current = slide;
    slide.onfinish = finish;
  }

  useEffect(() => {
    settleRef.current = settle;
  });

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || animation.current || isClosing) return;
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
      data-closing={isClosing ? "true" : undefined}
      aria-label={`${photo.title} (${currentIndex + 1} of ${photos.length})`}
      onClick={(event) => {
        if (event.target === dialog.current) requestClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onKeyDown={(event) => {
        trapTab(event);
      }}
      className="gallery-lightbox-dialog fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden overscroll-none border-0 bg-transparent p-0 text-white open:flex open:items-center open:justify-center"
    >
      {/* Top-right Close Button */}
      <button
        type="button"
        onClick={requestClose}
        className={`${controlButton} fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-20 sm:top-6 sm:right-6`}
        aria-label="Close photo preview"
      >
        <X size={22} aria-hidden="true" />
      </button>

      {/* Previous Button */}
      <button
        type="button"
        onClick={() => settle(-1)}
        className={`${controlButton} fixed top-1/2 left-3 z-20 -translate-y-1/2 sm:left-6`}
        aria-label="Previous photo"
      >
        <ChevronLeft size={24} aria-hidden="true" />
      </button>

      {/* Next Button */}
      <button
        type="button"
        onClick={() => settle(1)}
        className={`${controlButton} fixed top-1/2 right-3 z-20 -translate-y-1/2 sm:right-6`}
        aria-label="Next photo"
      >
        <ChevronRight size={24} aria-hidden="true" />
      </button>

      {/* Centered Image Only */}
      <div
        className="relative flex h-full w-full items-center justify-center touch-none select-none"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={() => settle(0)}
        onClick={(event) => {
          if (event.target === event.currentTarget) requestClose();
        }}
      >
        <div ref={rail} className="pointer-events-none relative flex h-full w-full items-center justify-center">
          {[-1, 0, 1].map((offset) => {
            const item = adjacent(offset);
            return (
              <div
                key={item.id}
                aria-hidden={offset !== 0}
                className="absolute inset-0 flex items-center justify-center p-4 sm:p-12"
                style={{ transform: `translateX(${offset * 100}%)` }}
              >
                <Image
                  src={item.imageUrl}
                  alt={item.subtitle}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 639px) 88vw, (max-width: 1180px) 82vw, 960px"
                  quality={90}
                  loading="eager"
                  fetchPriority={offset ? "low" : "auto"}
                  draggable={false}
                  style={{
                    aspectRatio: `${item.width} / ${item.height}`,
                    width: `min(var(--lb-w, 88vw), calc(var(--lb-h, 76dvh) * ${item.width} / ${item.height}))`,
                    height: "auto",
                  }}
                  className="pointer-events-auto rounded-2xl object-contain shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:rounded-3xl sm:[--lb-h:82dvh] sm:[--lb-w:min(82vw,960px)]"
                />
              </div>
            );
          })}
        </div>
      </div>
    </dialog>
  );
}
