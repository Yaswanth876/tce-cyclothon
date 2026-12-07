"use client";

import { useEffect, useRef, useState } from "react";
import {
  Award,
  ArrowUpRight,
  Bike,
  Plus,
  UsersRound,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { Route } from "@/data/eventConfig";

export interface RouteMapMeta {
  href: string;
}

interface RouteCarouselProps {
  routes: Route[];
  routeMaps: Record<string, RouteMapMeta>;
}

export function RouteCarousel({ routes, routeMaps }: RouteCarouselProps) {
  const [activeRoute, setActiveRoute] = useState<Route | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeRoute && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [activeRoute]);

  const activeMap = activeRoute ? routeMaps[activeRoute.id] : undefined;
  const ActiveRouteIcon = activeRoute?.category === "21 KM" ? Bike : UsersRound;
  const activeRouteTone = activeRoute?.category === "21 KM"
    ? "bg-primary-tint"
    : "bg-energy-gold/20";

  return (
    <>
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6">
        {routes.map((route) => {
          const RouteIcon = route.category === "21 KM" ? Bike : UsersRound;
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
                    className="absolute -right-10 -top-14 size-44 rounded-full border border-forest-green/10 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
                  />
                  <span className="relative flex size-12 items-center justify-center rounded-full bg-white/75 text-forest-green">
                    <RouteIcon size={22} strokeWidth={1.8} aria-hidden="true" />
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
                      className="flex size-11 shrink-0 items-center justify-center rounded-full border border-forest-green/20 text-forest-green transition-colors group-hover:bg-forest-green group-hover:text-white motion-reduce:transition-none"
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
        aria-describedby="route-dialog-description"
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
          <>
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
                className="inline-flex items-center justify-center ui-button ui-button--quiet ui-button--icon shrink-0 bg-white/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </header>

            <div className="p-6 sm:p-8">
              <p
                id="route-dialog-description"
                className="text-sm leading-relaxed text-muted sm:text-base"
              >
                Review the distance, estimated time, terrain and elevation.
                Open the map for route directions.
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-5 border-y border-border py-5">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted">
                    Distance
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                    {activeRoute.distanceKm} KM
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted">
                    Estimated time
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                    {activeRoute.estimatedTime}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted">
                    Terrain
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                    {activeRoute.terrain}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted">
                    Elevation
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                    {activeRoute.elevation}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex items-center gap-3 text-sm font-medium text-forest-green">
                <Award size={19} aria-hidden="true" />
                <span>Finisher Medal &amp; E-Certificate</span>
              </div>

              {activeMap && (
                <a
                  href={activeMap.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-button ui-button--primary mt-6 inline-flex w-full sm:w-auto"
                >
                  Open route in Maps
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
