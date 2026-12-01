"use client";

import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CardSpotlightProps {
  children: ReactNode;
  className?: string;
}

export function CardSpotlight({ children, className }: CardSpotlightProps) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spotlight-x",
      `${event.clientX - bounds.left}px`
    );
    event.currentTarget.style.setProperty(
      "--spotlight-y",
      `${event.clientY - bounds.top}px`
    );
  };

  return (
    <div
      className={cn("aceternity-card-spotlight", className)}
      onPointerMove={handlePointerMove}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}
