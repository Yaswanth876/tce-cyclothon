import { eventConfig } from "@/data/eventConfig";
import { CyclistSilhouette } from "@/components/preloader/CyclistSilhouette";

const { event, routes } = eventConfig;
const EDITIONS = [
  {
    period: "March 2020",
    dateTime: "2020-03",
    title: "Pedal for a Purpose",
    description:
      "An International Women’s Day ride for Women’s Breast Cancer awareness and healthy living.",
    impact: "300+ riders · Women’s Breast Cancer awareness",
  },
  {
    period: "October 2024",
    dateTime: "2024-10",
    title: "Pedal to Recycle",
    description:
      "Riders covered a 21 KM circuit in Madurai to promote plastic reuse and environmental care.",
    impact: "450+ riders · 21 KM circuit",
  },
  {
    period: event.displayDate,
    dateTime: event.isoDate,
    title: "Pedal Against Drugs",
    description:
      `The ${event.isoDate.slice(0, 4)} ride promotes drug awareness across Madurai. Riders receive a finisher medal and E-Certificate.`,
    impact: `${routes.map(({ category, label }) => `${category} ${label}`).join(" · ")} · SDG 3.5`,
  },
];

export function CyclothonHistorySection() {
  return (
    <section
      aria-labelledby="history-heading"
      className="border-t border-border bg-background px-gutter py-section"
    >
      <div className="mx-auto max-w-7xl">
        <header data-motion-reveal="stagger" className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold text-forest-green">
            Pedal for a Purpose · Madurai
          </p>
          <h2
            id="history-heading"
            className="text-[clamp(1.625rem,8vw,1.875rem)] font-light leading-tight tracking-tight text-foreground sm:text-4xl"
          >
            TCE Cyclothon through the years
          </h2>
        </header>

        <ol
          data-motion-reveal="stagger"
          className="relative grid gap-8 before:absolute before:bottom-0 before:left-[4px] before:top-1 before:w-[2px] before:bg-forest-green before:content-[''] md:grid-cols-3 md:gap-8 md:before:bottom-auto md:before:left-[4px] md:before:right-auto md:before:top-[3.5px] md:before:h-[2px] md:before:w-[calc(66.6667%+0.6667rem)]"
        >
          {EDITIONS.map((edition, index) => {
            const isLatest = index === EDITIONS.length - 1;

            return (
              <li
                key={edition.title}
                className="relative pl-7 md:pl-0 md:pt-8"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 z-10 size-[9px] rounded-full ring-4 ring-background ${isLatest ? "timeline-pulse-ring bg-energy-gold" : "bg-forest-green"
                    }`}
                />
                {isLatest ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-7 left-1 z-20 w-8 -translate-x-1/2"
                  >
                    <CyclistSilhouette t={5.0} className="block w-full" />
                  </span>
                ) : null}
                <time
                  dateTime={edition.dateTime}
                  className={`text-sm font-semibold ${isLatest ? "text-primary" : "text-forest-green"
                    }`}
                >
                  {edition.period}
                </time>
                <h3 className="mt-4 text-xl font-medium tracking-tight text-deep-green">
                  {edition.title}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                  {edition.description}
                </p>
                <p className="mt-5 border-t border-border pt-4 text-sm text-foreground/70">
                  {edition.impact}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
