import { eventConfig } from "@/data/eventConfig";
import { AnimatedCounter } from "./AnimatedCounter";
import { CategoryPills } from "./CategoryPills";
import { RegisterButton } from "./RegisterButton";
import { CardSpotlight } from "./ui/CardSpotlight";

interface MissionStat {
  label: string;
  target?: number;
  suffix?: string;
  duration?: number;
  staticValue?: string;
}

const MISSION_STATS: MissionStat[] = [
  { label: "Men", target: 21, suffix: " KM", duration: 1100 },
  { label: "Women & Kids", target: 10, suffix: " KM", duration: 950 },
  { label: "Participants", target: 500, suffix: "+", duration: 1350 },
  { label: "Medal & E-Certificate", staticValue: "Included" },
];

export function MissionSection() {
  const { routes } = eventConfig;

  return (
    <section
      id="mission"
      aria-labelledby="mission-heading"
      className="py-section px-gutter"
    >
      <div className="max-w-7xl mx-auto">
        <div
          data-motion-reveal="stagger"
          className="grid min-w-0 md:grid-cols-2 gap-12 md:gap-16 items-start"
        >
          {/* Left column */}
          <div className="min-w-0">
            <h2
              id="mission-heading"
              className="text-[clamp(1.625rem,8vw,1.875rem)] sm:text-4xl md:text-5xl font-light text-foreground leading-[1.1] tracking-tight mb-5"
            >
              Ride for a{" "}
              <span className="text-primary">drug-free Madurai</span>
            </h2>

            <p className="text-muted text-base md:text-lg leading-relaxed mb-10 max-w-lg">
              Support drug awareness through cycling. Choose the{" "}
              <strong className="text-foreground font-semibold">21 KM Men’s ride</strong>{" "}
              or the{" "}
              <strong className="text-foreground font-semibold">10 KM Women &amp; Kids ride</strong>.
              Every rider receives a finisher medal and E-Certificate.
            </p>

            {/* Category pills + route detail — interactive */}
            <CategoryPills routes={routes} />
          </div>

          {/* Right column */}
          <div className="flex min-w-0 flex-col gap-5">
            {/* Anti-Drug Pledge card */}
            <CardSpotlight className="ui-card ui-card--dark p-7 md:p-9">
              <h3 className="text-white text-xl md:text-2xl font-light mb-2 leading-snug">
                Take a{" "}
                <span className="text-soft-mint">stand against drugs</span>
              </h3>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                Sign the pledge. Join the ride for a drug-free future.
              </p>
              <RegisterButton
                size="md"
                className="w-full sm:w-auto"
              />
            </CardSpotlight>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              {MISSION_STATS.map((stat) => (
                <div
                  key={stat.label}
                  data-motion-surface
                  className="ui-card-inset min-w-0 px-1 py-3 text-center sm:p-5"
                >
                  <p className="mb-1 text-[clamp(1rem,5vw,1.5rem)] font-bold leading-tight text-forest-green lg:text-3xl">
                    {stat.target !== undefined ? (
                      <AnimatedCounter
                        target={stat.target}
                        suffix={stat.suffix}
                        duration={stat.duration}
                      />
                    ) : (
                      stat.staticValue
                    )}
                  </p>
                  <p className="text-xs text-muted font-light">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
