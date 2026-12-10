const EDITIONS = [
  {
    period: "March 2020",
    dateTime: "2020-03",
    edition: "Inaugural ride",
    title: "Pedal for a Purpose",
    description:
      "An International Women’s Day ride for cancer awareness and healthy living.",
    impact: "300+ riders · Cancer awareness",
  },
  {
    period: "October 2024",
    dateTime: "2024-10",
    edition: "Season 2",
    title: "Cycle to Recycle",
    description:
      "Riders covered a 21 KM circuit in Madurai to promote plastic reuse and environmental care.",
    impact: "450+ riders · 21 KM circuit",
  },
  {
    period: "February 2027",
    dateTime: "2027-02",
    edition: "Madurai District Edition",
    title: "Pedal No to Drug",
    description:
      "The 2027 edition promotes drug awareness with 21 KM Men’s and 10 KM Women & Kids rides. Riders receive a finisher medal and E-Certificate.",
    impact: "Men 21 KM · Women & Kids 10 KM · SDG 3.5",
  },
];

export function CyclothonHistorySection() {
  return (
    <section
      aria-labelledby="history-heading"
      className="border-t border-border bg-background px-gutter py-section"
    >
      <div className="mx-auto max-w-7xl">
        <header data-motion-reveal="fade" className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold text-forest-green">
            Three editions in Madurai
          </p>
          <h2
            id="history-heading"
            className="text-3xl font-light leading-tight tracking-tight text-foreground sm:text-4xl"
          >
            TCE Cyclothon through the years
          </h2>
        </header>

        <ol
          data-motion-reveal="stagger"
          className="relative grid gap-8 before:absolute before:bottom-0 before:left-[4px] before:top-1 before:w-px before:bg-border before:content-[''] md:grid-cols-3 md:gap-8 md:before:bottom-auto md:before:left-0 md:before:right-0 md:before:top-[4px] md:before:h-px md:before:w-auto"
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
                  className={`absolute left-0 top-0 z-10 size-[9px] rounded-full ring-4 ring-background ${
                    isLatest ? "timeline-pulse-ring bg-energy-gold" : "bg-forest-green"
                  }`}
                />
                <time
                  dateTime={edition.dateTime}
                  className={`text-sm font-semibold ${
                    isLatest ? "text-primary" : "text-forest-green"
                  }`}
                >
                  {edition.period}
                </time>
                <p className="mt-1 text-sm text-muted">{edition.edition}</p>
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
