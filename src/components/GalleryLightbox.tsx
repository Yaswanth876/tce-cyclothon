"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Calendar, MapPin, Users, Award, Camera } from "lucide-react";
import { GalleryPhoto } from "@/data/galleryData";

interface GalleryLightboxProps {
  photo: GalleryPhoto;
  currentIndex?: number;
  totalCount?: number;
  onClose: () => void;
  onNavigate: (direction: "prev" | "next") => void;
}

export function GalleryLightbox({
  photo,
  currentIndex,
  totalCount,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const touchStartXRef = useRef<number | null>(null);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate("prev");
      if (e.key === "ArrowRight") onNavigate("next");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onNavigate]);

  // Lock background scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;

    // Minimum swipe distance of 50px
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        // Swiped left -> next
        onNavigate("next");
      } else {
        // Swiped right -> prev
        onNavigate("prev");
      }
    }
    touchStartXRef.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-transparent p-3 backdrop-blur-sm animate-in fade-in duration-300 sm:p-6 sm:backdrop-blur-xl lg:p-10"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Header Controls */}
      <div className="absolute top-4 left-4 right-4 z-50 flex items-center justify-between pointer-events-none">
        {/* Index counter */}
        {currentIndex !== undefined && totalCount !== undefined ? (
          <div className="pointer-events-auto inline-flex items-center gap-2 text-xs font-mono text-white/80">
            <Camera size={13} className="text-soft-mint" />
            <span>
              {currentIndex + 1} / {totalCount}
            </span>
          </div>
        ) : (
          <div />
        )}

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="pointer-events-auto inline-flex items-center justify-center p-2 text-white/80 transition-colors hover:text-white"
          aria-label="Close photo preview"
        >
          <X size={30} />
        </button>
      </div>

      {/* Prev / Next buttons */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate("prev");
        }}
        className="absolute left-3 z-50 inline-flex items-center justify-center p-2 text-white/80 transition-colors hover:text-white sm:left-6"
        aria-label="Previous photo"
      >
        <ChevronLeft size={36} />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate("next");
        }}
        className="absolute right-3 z-50 inline-flex items-center justify-center p-2 text-white/80 transition-colors hover:text-white sm:right-6"
        aria-label="Next photo"
      >
        <ChevronRight size={36} />
      </button>

      {/* Main Content Modal */}
      <div
        key={photo.id}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[85dvh] max-w-[90vw] w-fit items-center justify-center overflow-hidden rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-300"
      >
        <Image
          key={photo.id}
          src={photo.imageUrl}
          alt={photo.subtitle}
          width={0}
          height={0}
          sizes="90vw"
          className="gallery-lightbox-image block h-[80dvh] w-auto max-w-[90vw] object-contain"
          loading="eager"
        />
      </div>
    </div>
  );
}
