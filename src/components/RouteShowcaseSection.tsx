import { eventConfig } from "@/data/eventConfig";
import { RouteCarousel } from "./RouteCarousel";
import { MapPin, ArrowUpRight } from "lucide-react";

const GOOGLE_MAP_ROUTES = [
  {
    title: "Cyclothon Adults",
    href: "https://maps.app.goo.gl/X8roxug88GTawFa3A?g_st=aw",
    embedSrc:
      "https://maps.google.com/maps?saddr=9.8831954,78.0821188&daddr=9.8857535,78.0766019+to:9.9055044,78.0986849+to:9.9454485,78.0993088+to:9.9224007,78.0940956+to:9.8919126,78.0765546+to:9.8855491,78.0788966+to:9.8832,78.0818363&output=embed",
  },
  {
    title: "Cyclothon Mini",
    href: "https://maps.app.goo.gl/sVsnaoS3GLaFJB68A?g_st=aw",
    embedSrc:
      "https://maps.google.com/maps?saddr=9.8831954,78.0821188&daddr=9.8857535,78.0766019+to:9.9055044,78.0986849+to:9.8916731,78.0763994+to:9.885594,78.0787537+to:9.8832145,78.0815439&output=embed",
  },
];

export function RouteShowcaseSection() {
  const { routes } = eventConfig;

  return (
    <section
      id="route"
      aria-labelledby="route-heading"
      className="py-section bg-background border-y border-border overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div
          data-motion-reveal="fade"
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <h2
              id="route-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-light text-foreground leading-[1.1] tracking-tight"
            >
              Choose your{" "}
              <span className="text-primary">ride</span>
            </h2>
            <p className="text-muted mt-3 text-base max-w-lg">
              20.2 km Adults Cyclothon loop from TCE Campus north along Bypass
              Road to Vilangudi/Thathaneri, returning through S.S. Colony and
              Pasumalai.
            </p>
          </div>

          {/* Route summary */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 shrink-0 text-sm">
            {routes.map((r) => (
              <p key={r.id} className="font-semibold text-forest-green">
                {r.category} <span className="font-normal text-muted">{r.label}</span>
              </p>
            ))}
          </div>
        </div>

        {/* Carousel */}
        <div data-motion-reveal="fade">
          <RouteCarousel routes={routes} />
        </div>

        {/* Google Maps Route Windows */}
        <div
          data-motion-reveal="fade"
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
          {GOOGLE_MAP_ROUTES.map((route) => (
            <div
              key={route.title}
              className="rounded-card bg-surface border border-border overflow-hidden flex flex-col"
            >
              <div className="h-48 w-full bg-background relative">
                <iframe
                  src={route.embedSrc}
                  title={`${route.title} route map`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-5 py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="size-8 rounded-full bg-primary-tint text-primary flex items-center justify-center shrink-0">
                    <MapPin size={15} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-foreground truncate">
                    {route.title}
                  </span>
                </div>
                <a
                  href={route.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-white hover:bg-forest-green motion-safe:transition-colors shrink-0"
                >
                  Open in new tab
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
