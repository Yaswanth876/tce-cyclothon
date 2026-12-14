import { useId } from "react";
import { cn } from "@/lib/cn";
import type { Route } from "@/data/eventConfig";

interface RouteMapSpec {
  pathD: string;
  tceAnchor: { x: number; y: number };
  ariaTitle: string;
  captionSummary: string;
}

const ROUTE_VIEWBOX = "0 0 940 840";

const ROUTE_MAP_SPECS: Record<Route["category"], RouteMapSpec> = {
  "21 KM": {
    pathD:
      "M556 64 543 87 546 93 544 105 528 139 523 157 517 163 462 178 415 177 385 173 356 194 307 212 251 200 218 180 207 182 189 204 121 258 109 274 102 315 87 335 82 347 74 398 62 432 61 457 67 480 66 486 44 510 43 560 47 565 58 569 93 575 143 571 169 578 223 577 268 585 301 595 305 619 310 630 342 669 363 711 390 740 404 768 433 798 445 789 516 701 587 633 607 620 617 616 651 615 678 623 744 631 749 626 781 572 780 461 787 409 815 371 843 325 883 274 882 264 894 247 891 242 824 219 670 187 667 155 661 149 553 135 553 108 560 94Z",
    tceAnchor: { x: 556, y: 64 },
    ariaTitle: "21 KM route loop map starting and finishing at TCE",
    captionSummary: "21 KM circuit",
  },
  "10 KM": {
    pathD:
      "M652 84 663 114 661 118 663 151 658 155 639 160 634 167 631 197 632 242 628 248 573 284 527 296 367 293 299 343 280 360 243 410 200 498 201 563 167 612 172 651 413 662 420 669 418 690 420 717 407 736 362 784 353 785 349 774 351 731 345 724 305 717 240 715 176 697 172 651",
    tceAnchor: { x: 652, y: 84 },
    ariaTitle: "10 KM route map starting at TCE",
    captionSummary: "10 KM route",
  },
};

export interface RouteMapProps {
  category: Route["category"];
  className?: string;
}

/**
 * Renders the vector circuit/route map for the selected ride category,
 * anchored at the TCE campus beacon.
 */
export function RouteMap({ category, className }: RouteMapProps) {
  const uid = useId().replace(/:/g, "");
  const spec = ROUTE_MAP_SPECS[category];

  return (
    <figure
      className={cn(
        "overflow-hidden rounded-panel border border-forest-green/15 bg-surface text-deep-green",
        className
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center px-3 pt-3 pb-2 sm:px-5 sm:pt-4",
          category === "21 KM" ? "bg-soft-mint/65" : "bg-energy-gold/10"
        )}
      >
        <svg
          viewBox={ROUTE_VIEWBOX}
          role="img"
          aria-labelledby={`route-map-title-${uid}`}
          className="h-auto max-h-[340px] w-full sm:max-h-[400px]"
          preserveAspectRatio="xMidYMid meet"
        >
          <title id={`route-map-title-${uid}`}>{spec.ariaTitle}</title>

          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={spec.pathD} stroke="var(--brand-white)" strokeWidth="18" />
            {/* Keep the entire course visible while the green line draws. */}
            <path
              d={spec.pathD}
              stroke="var(--brand-forest-green)"
              strokeOpacity="0.25"
              strokeWidth="9"
            />
            <path
              d={spec.pathD}
              pathLength={1}
              stroke="var(--brand-forest-green)"
              strokeWidth="9"
              className="route-map-21km-draw"
            />
          </g>

          {/* TCE beacon & callout pill anchored at TCE campus */}
          <g transform={`translate(${spec.tceAnchor.x}, ${spec.tceAnchor.y})`}>
            <circle
              r="24"
              fill="none"
              stroke="var(--brand-primary)"
              strokeWidth="3"
              className="route-map-21km-beacon"
            />
            <circle r="21" fill="var(--brand-white)" stroke="var(--brand-deep-green)" strokeWidth="5" />
            <circle r="13" fill="var(--brand-energy-gold)" />

            <rect x="38" y="-34" width="140" height="68" rx="34" fill="var(--brand-deep-green)" />
            <text
              x="108"
              y="0"
              textAnchor="middle"
              dominantBaseline="central"
              fill="var(--brand-white)"
              fontSize="38"
              fontWeight="600"
              letterSpacing="0.04em"
            >
              TCE
            </text>
          </g>
        </svg>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-3 text-xs sm:text-sm">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-2.5 shrink-0 rounded-full bg-energy-gold ring-2 ring-deep-green"
          />
          Start &amp; finish at TCE Campus
        </span>
        <span className="shrink-0 whitespace-nowrap font-medium text-forest-green">
          {spec.captionSummary}
        </span>
      </figcaption>
    </figure>
  );
}

export default RouteMap;
