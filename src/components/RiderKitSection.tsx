import dynamic from "next/dynamic";
import { eventConfig } from "@/data/eventConfig";

const KitItemViewer = dynamic(() =>
  import("./KitItemViewer").then((mod) => mod.KitItemViewer)
);

export function RiderKitSection() {
  const { riderKit } = eventConfig;

  return (
    <section
      id="kit"
      aria-labelledby="kit-heading"
      className="py-section px-gutter"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div data-motion-reveal="fade" className="mb-12 md:mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2
                id="kit-heading"
                className="text-[clamp(1.625rem,8vw,1.875rem)] sm:text-4xl md:text-5xl font-light text-foreground leading-[1.1] tracking-tight"
              >
                Your{" "}
                <span className="text-primary">SDG 3 rider kit</span>
              </h2>
              <p className="text-muted mt-3 text-base max-w-lg">
                See the finisher medal and E-Certificate included with both
                ride categories.
              </p>
            </div>
            <div className="shrink-0">
              <div
                data-motion-surface
                className="ui-card-inset px-6 py-4 text-center"
              >
                <p className="text-3xl font-bold text-forest-green tabular-nums">
                  {riderKit.length}
                </p>
                <p className="text-xs text-muted font-light">Kit items</p>
              </div>
            </div>
          </div>
        </div>

        <div data-motion-reveal="fade">
          <KitItemViewer items={riderKit} />
        </div>
      </div>
    </section>
  );
}
