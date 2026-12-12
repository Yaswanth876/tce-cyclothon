import { useId } from "react";
import { cn } from "@/lib/cn";
import type { Route } from "@/data/eventConfig";

interface RouteMapSpec {
  pathD: string;
  tceAnchor: { x: number; y: number };
  ambientCenter: { cx: number; cy: number };
  ariaTitle: string;
  captionSummary: string;
}

const ROUTE_VIEWBOX = "0 0 940 840";

const ROUTE_MAP_SPECS: Record<Route["category"], RouteMapSpec> = {
  "21 KM": {
    pathD:
      "M556 64 543 87 546 93 544 105 528 139 523 157 517 163 462 178 415 177 385 173 356 194 307 212 251 200 218 180 207 182 189 204 121 258 109 274 102 315 87 335 82 347 74 398 62 432 61 457 67 480 66 486 44 510 43 560 47 565 58 569 93 575 143 571 169 578 223 577 268 585 301 595 305 619 310 630 342 669 363 711 390 740 404 768 433 798 445 789 516 701 587 633 607 620 617 616 651 615 678 623 744 631 749 626 781 572 780 461 787 409 815 371 843 325 883 274 882 264 894 247 891 242 824 219 670 187 667 155 661 149 553 135 553 108 560 94Z",
    tceAnchor: { x: 556, y: 64 },
    ambientCenter: { cx: 470, cy: 435 },
    ariaTitle: "21 KM route loop map starting and finishing at TCE",
    captionSummary: "21 KM circuit",
  },
  "10 KM": {
    pathD:
      "M652 84 663 114 661 118 663 151 658 155 639 160 634 167 631 197 632 242 628 248 573 284 527 296 367 293 299 343 280 360 243 410 200 498 201 563 167 612 172 651 413 662 420 669 418 690 420 717 407 736 362 784 353 785 349 774 351 731 345 724 305 717 240 715 176 697 172 651",
    tceAnchor: { x: 652, y: 84 },
    ambientCenter: { cx: 440, cy: 455 },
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
  const glowFilterId = `route-map-glow-${uid}`;
  const gridPatternId = `route-map-grid-${uid}`;
  const ambientGradientId = `route-map-ambient-${uid}`;

  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-forest-green/25 bg-[#050806] text-white shadow-card",
        className
      )}
    >
      <div className="relative flex items-center justify-center bg-[radial-gradient(circle_at_50%_46%,rgba(163,255,46,0.08)_0%,rgba(5,8,6,0)_68%)] px-3 pt-3 pb-2 sm:px-5 sm:pt-4">
        <svg
          viewBox={ROUTE_VIEWBOX}
          role="img"
          aria-labelledby={`route-map-title-${uid}`}
          className="h-auto max-h-[340px] w-full sm:max-h-[400px]"
          preserveAspectRatio="xMidYMid meet"
        >
          <title id={`route-map-title-${uid}`}>{spec.ariaTitle}</title>

          <defs>
            <pattern
              id={gridPatternId}
              width="36"
              height="36"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="18" cy="18" r="1" fill="rgba(255, 255, 255, 0.06)" />
            </pattern>

            <radialGradient id={ambientGradientId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#9ef01a" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#9ef01a" stopOpacity="0" />
            </radialGradient>

            <filter
              id={glowFilterId}
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width="940" height="840" fill={`url(#${gridPatternId})`} />
          <circle
            cx={spec.ambientCenter.cx}
            cy={spec.ambientCenter.cy}
            r="360"
            fill={`url(#${ambientGradientId})`}
          />

          {/* Subtle full-route underlayer visible immediately on open */}
          <path
            d={spec.pathD}
            fill="none"
            stroke="#9ef01a"
            strokeOpacity="0.18"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Soft neon outer glow */}
          <path
            d={spec.pathD}
            pathLength={1}
            fill="none"
            stroke="#8be81a"
            strokeOpacity="0.45"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#${glowFilterId})`}
            className="route-map-21km-draw"
          />

          {/* Crisp primary route line */}
          <path
            d={spec.pathD}
            pathLength={1}
            fill="none"
            stroke="#b4ff39"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="route-map-21km-draw"
          />

          {/* TCE beacon & callout pill anchored at TCE campus */}
          <g transform={`translate(${spec.tceAnchor.x}, ${spec.tceAnchor.y})`}>
            <circle
              r="22"
              fill="none"
              stroke="#b4ff39"
              strokeWidth="2"
              className="route-map-21km-beacon"
            />
            <circle
              r="18"
              fill="#050806"
              fillOpacity="0.78"
              stroke="#b4ff39"
              strokeWidth="3.5"
            />
            <circle r="9.5" fill="#b4ff39" />

            <polygon
              points="28,-4 56,-16 56,4"
              fill="#9ef01a"
              fillOpacity="0.72"
            />
            <rect x="52" y="-31" width="108" height="48" rx="14" fill="#b4ff39" />
            <text
              x="106"
              y="-6"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#071107"
              fontSize="26"
              fontWeight="700"
              letterSpacing="0.04em"
            >
              TCE
            </text>
          </g>
        </svg>
      </div>

      <figcaption className="flex items-center justify-between gap-3 border-t border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-white/75">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-[#b4ff39] shadow-[0_0_8px_#b4ff39]"
          />
          Start &amp; finish at TCE Campus
        </span>
        <span className="shrink-0 whitespace-nowrap font-medium text-[#b4ff39]">
          {spec.captionSummary}
        </span>
      </figcaption>
    </figure>
  );
}

export default RouteMap;
