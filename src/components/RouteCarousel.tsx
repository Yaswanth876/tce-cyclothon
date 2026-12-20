"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Bike, Plus, UsersRound, X } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Route } from "@/data/eventConfig";
import { RouteMap } from "./RouteMap";

interface RouteCarouselProps {
  routes: Route[];
}

export function RouteCarousel({ routes }: RouteCarouselProps) {
  const [activeRoute, setActiveRoute] = useState<Route | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeRoute && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [activeRoute]);

  const ActiveRouteIcon = activeRoute?.category === "21 KM" ? Bike : UsersRound;
  const activeRouteTone = activeRoute?.category === "21 KM"
    ? "bg-primary-tint"
    : "bg-energy-gold/20";

  return (
    <>
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6">
        {routes.map((route) => {
          const cardTone =
            route.category === "21 KM" ? "bg-primary-tint" : "bg-energy-gold/20";

          return (
            <article key={route.id} className="h-full">
              <h3 className="h-full">
                <button
                  type="button"
                  onClick={() => setActiveRoute(route)}
                  aria-haspopup="dialog"
                  aria-controls="route-details-dialog"
                  aria-label={`View ${route.category} ${route.label} ride details`}
                  className={cn(
                    "ui-card ui-card--interactive group relative flex min-h-52 w-full flex-col justify-between overflow-hidden p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 sm:min-h-56 sm:p-8",
                    cardTone
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -right-10 -top-14 size-44 rounded-full border border-forest-green/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-115 motion-reduce:transition-none"
                  />
                  <span className="relative flex w-full items-center justify-center">
                    <Image
                      src="/images/LOGO.png"
                      alt=""
                      width={1050}
                      height={488}
                      sizes="(max-width: 639px) 176px, 224px"
                      className="h-auto w-44 object-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none sm:w-56"
                    />
                  </span>
                  <span className="relative mt-8 flex w-full items-end justify-between gap-4">
                    <span>
                      <span className="block text-sm font-medium text-forest-green">
                        {route.label}
                      </span>
                      <span className="mt-1 block text-4xl font-semibold leading-none tracking-tight text-deep-green sm:text-5xl">
                        {route.category}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex size-11 shrink-0 items-center justify-center rounded-full border border-forest-green/20 text-forest-green transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-90 group-hover:scale-105 group-hover:bg-forest-green group-hover:text-white motion-reduce:transition-none"
                    >
                      <Plus size={20} strokeWidth={1.8} />
                    </span>
                  </span>
                </button>
              </h3>
            </article>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        id="route-details-dialog"
        aria-labelledby="route-dialog-title"
        className="route-dialog"
        onClose={() => setActiveRoute(null)}
        onCancel={(event) => {
          event.preventDefault();
          dialogRef.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            dialogRef.current?.close();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
      >
        {activeRoute && (
          <div key={activeRoute.id} className="panel-switch-enter">
            <header
              className={cn(
                "flex items-start justify-between gap-5 p-6 sm:p-8",
                activeRouteTone
              )}
            >
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/75 text-forest-green">
                  <ActiveRouteIcon
                    size={22}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-sm font-medium text-forest-green">
                    Ride details
                  </p>
                  <h2
                    id="route-dialog-title"
                    className="mt-1 text-3xl font-semibold leading-tight tracking-tight text-deep-green sm:text-4xl"
                  >
                    {activeRoute.label}
                  </h2>
                  <p className="mt-1 text-base text-forest-green">
                    {activeRoute.category} ride
                  </p>
                </div>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Close route details"
                className={cn(
                  "inline-flex items-center justify-center ui-button ui-button--quiet ui-button--icon shrink-0 bg-white/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2",
                  activeRoute.category === "10 KM" &&
                    "before:bg-energy-gold/20 hover:bg-white hover:text-deep-green motion-reduce:hover:bg-transparent"
                )}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </header>

            <div className="p-6 sm:p-8">
              <RouteMap category={activeRoute.category} />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
