import { MapPin, Calendar } from "lucide-react";
import { HeroStage } from "./HeroStage";
import { RegisterButton } from "./RegisterButton";
import { eventConfig } from "@/data/eventConfig";

export function HeroSection() {
  const { event } = eventConfig;

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative mx-3 md:mx-4 mt-3 md:mt-4 rounded-3xl overflow-hidden min-h-[80vh] md:min-h-[88vh] flex flex-col justify-center"
    >
      <HeroStage>
        <div data-motion-reveal="stagger" className="max-w-5xl">
          <p
            className="mt-8 sm:mt-12 mb-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {event.venue}
          </p>

          <div
            className="mb-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-charcoal sm:text-base"
          >
            <span className="group flex items-center gap-2">
              <Calendar
                size={16}
                className="shrink-0 text-forest-green transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none"
              />
              {event.date ?? "14 Feb 2027"}
            </span>
            <span className="group flex items-center gap-2">
              <MapPin
                size={16}
                className="shrink-0 text-forest-green transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none"
              />
              {event.city}, {event.state}
            </span>
            <span>Flag-off: {event.flagOffTime ?? "TBD"}</span>
          </div>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            <RegisterButton size="lg" label="Register now" />
            <a
              href="#route"
              className="group inline-flex ui-button ui-button--secondary ui-button--large"
            >
              <span>Explore routes</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 motion-safe:group-hover:translate-x-1 motion-reduce:transition-none"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </HeroStage>
    </section>
  );
}
