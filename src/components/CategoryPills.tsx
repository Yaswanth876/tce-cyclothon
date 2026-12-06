"use client";

import { useState } from "react";
import type { Route } from "@/data/eventConfig";
import { Clock, Mountain, Award } from "lucide-react";

interface CategoryPillsProps {
  routes: Route[];
}

export function CategoryPills({ routes }: CategoryPillsProps) {
  const [activeId, setActiveId] = useState(routes[0]?.id ?? "");
  const activeRoute = routes.find((r) => r.id === activeId) ?? routes[0];

  return (
    <div className="min-w-0">
      {/* Route tabs */}
      <div
        role="tablist"
        aria-label="Route categories"
        className="flex min-w-0 gap-6 overflow-x-auto scrollbar-hide border-b border-border mb-8"
      >
        {routes.map((route) => (
          <button
            key={route.id}
            role="tab"
            aria-selected={activeId === route.id}
            aria-controls={`tab-panel-${route.id}`}
            id={`tab-${route.id}`}
            onClick={() => setActiveId(route.id)}
            className="ui-tab-button"
          >
            {route.category} · {route.label}
          </button>
        ))}
      </div>

      {/* Active category summary card */}
      {activeRoute && (
        <div
          key={activeRoute.id}
          id={`tab-panel-${activeRoute.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeRoute.id}`}
          data-motion-reveal="fade"
          data-motion-surface
          className="ui-card p-6"
        >
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 text-sm text-muted">
              <Clock size={15} className="text-forest-green" />
              <span>
                <strong className="text-foreground font-semibold">Time:</strong>{" "}
                {activeRoute.estimatedTime}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted">
              <Mountain size={15} className="text-forest-green" />
              <span>
                <strong className="text-foreground font-semibold">Terrain:</strong>{" "}
                {activeRoute.terrain}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted">
              <Mountain size={15} className="text-forest-green" />
              <span>
                <strong className="text-foreground font-semibold">Elevation:</strong>{" "}
                {activeRoute.elevation}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted">
              <Award size={15} className="text-forest-green" />
              <span>
                <strong className="text-foreground font-semibold">Rewards:</strong>{" "}
                Finisher Medal &amp; E-Certificate
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
