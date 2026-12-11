import { MapPin, Calendar } from "lucide-react";
import { RegisterButton } from "./RegisterButton";
import { Spotlight } from "./ui/Spotlight";
import { eventConfig } from "@/data/eventConfig";

export function HeroSection() {
  const { event } = eventConfig;

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative mx-3 md:mx-4 mt-3 md:mt-4 rounded-3xl overflow-hidden min-h-[80vh] md:min-h-[88vh] flex flex-col justify-center"
    >
      <div
        className="absolute inset-0"
        aria-hidden="true"
      >
        <video
          src="/tce-drone-shot.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover object-[center_45%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 82% 14%, color-mix(in srgb, var(--brand-primary) 14%, transparent) 0%, transparent 43%), linear-gradient(125deg, rgba(251, 253, 251, 0.97) 0%, color-mix(in srgb, var(--brand-off-white) 88%, transparent) 48%, color-mix(in srgb, var(--brand-soft-mint) 62%, transparent) 100%)",
          }}
        />
      </div>

      <Spotlight className="right-[-5rem] top-[-7rem] z-[1] hidden size-80 sm:block sm:right-[5%] sm:top-[-8rem] sm:size-[34rem]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-16 sm:px-10 md:px-12 lg:px-16">
        <div className="max-w-5xl">
          <h1
            id="hero-heading"
            aria-label="Pedal against Drugs"
            className="mb-6 sm:whitespace-nowrap text-[clamp(2.25rem,5.5vw,5.25rem)] font-light leading-[0.98] tracking-[-0.06em] text-deep-green"
          >
            {["Pedal", "against", "Drugs"].map((word, index) => (
              <span
                key={word}
                className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
              >
                <span data-hero-word className="inline-block">
                  {word}
                </span>
                {index < 2 ? "\u00A0" : null}
              </span>
            ))}
          </h1>

          <p
            data-hero-item
            className="mb-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {event.venue}
          </p>

          <div
            data-hero-item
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

          <div data-hero-item className="flex flex-wrap gap-3 sm:gap-4">
            <RegisterButton size="lg" label="Register now" />
            <a
              href="#route"
              className="group inline-flex ui-button ui-button--secondary ui-button--large"
            >
              <span>Explore routes</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
