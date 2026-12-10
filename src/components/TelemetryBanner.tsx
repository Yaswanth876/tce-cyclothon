import { eventConfig } from "@/data/eventConfig";
import { CountdownTimer } from "./CountdownTimer";
import { Calendar, MapPin, Clock, Bike } from "lucide-react";

const EVENT_TIME_ZONE = "Asia/Kolkata";
const EVENT_STARTS_AT = new Date("2027-02-14T06:00:00+05:30");
const EVENT_START_TIMESTAMP = EVENT_STARTS_AT.getTime();
const EVENT_DATE_LABEL = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: EVENT_TIME_ZONE,
}).format(EVENT_STARTS_AT);
const EVENT_TIME_LABEL = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: EVENT_TIME_ZONE,
})
  .format(EVENT_STARTS_AT)
  .toUpperCase();
const EVENT_DATE_TIME_LABEL = `${EVENT_DATE_LABEL} · ${EVENT_TIME_LABEL} IST`;

export function TelemetryBanner() {
  const { event } = eventConfig;

  const stats = [
    { icon: Bike, label: "Ride categories", value: "21 KM & 10 KM", sub: "Men 21 KM · Women & Kids 10 KM" },
    {
      icon: Calendar,
      label: "Event date",
      value: EVENT_DATE_LABEL,
      sub: "Asia/Kolkata · IST",
    },
    {
      icon: Clock,
      label: "Flag-off time",
      value: event.flagOffTime ?? "TBD",
      sub: "Report by 5:30 AM",
    },
    {
      icon: MapPin,
      label: "Starting point",
      value: "TCE Gate",
      sub: event.city + ", " + event.state,
    },
  ];

  return (
    <section
      id="telemetry"
      aria-labelledby="telemetry-heading"
      className="ui-card ui-card--dark relative mx-3 my-4 overflow-hidden py-section px-gutter md:mx-4"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-deep-green via-forest-green to-deep-green"
        aria-hidden="true"
      />

      {/* Green ambient glow */}
      <div
        className="ambient-glow-drift pointer-events-none absolute left-1/4 top-0 hidden h-96 w-96 opacity-15 blur-3xl sm:block"
        style={{ background: "radial-gradient(circle, var(--brand-primary) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      {/* Giant watermark */}
      <div
        className="absolute inset-x-0 bottom-0 overflow-hidden select-none pointer-events-none"
        aria-hidden="true"
      >
        <span
          className="block text-primary opacity-[0.07] text-[16vw] font-black leading-none tracking-tighter whitespace-nowrap"
        >
          DRUG FREE
        </span>
      </div>

      {/* Content */}
      <div
        data-motion-reveal="fade"
        className="relative z-10 max-w-7xl mx-auto"
      >
        <h2
          id="telemetry-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-light text-white leading-[1.1] tracking-tight mb-3"
        >
          Plan your ride.
        </h2>
        <p className="text-white/80 text-base md:text-lg mb-10 max-w-xl">
          Find the date, flag-off time, starting point and ride options.
        </p>

        {/* Stats grid */}
        <div
          data-motion-reveal="stagger"
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
        >
          {stats.map(({ icon: Icon, label, value, sub }) => (
            <div
              key={label}
              data-motion-surface
              className="group ui-card ui-card--glass min-w-0 px-3 py-4 sm:px-5 sm:py-5 sm:backdrop-blur-md"
            >
              <Icon
                size={16}
                className="text-soft-mint mb-2 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110 motion-reduce:transition-none"
                aria-hidden="true"
              />
              <p className="text-white/75 text-xs font-semibold uppercase tracking-widest mb-1">
                {label}
              </p>
              <p className="break-words text-[clamp(0.875rem,4vw,1.25rem)] font-black leading-tight text-white sm:text-xl md:text-2xl">
                {value}
              </p>
              <p className="text-white/75 text-xs mt-0.5">{sub}</p>
            </div>
          ))}
        </div>

        <div className="ui-card ui-card--glass mt-6 grid gap-5 p-4 sm:mt-8 sm:p-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-center">
          <div className="border-l-2 border-energy-gold pl-4 sm:pl-5">
            <h3 className="text-base font-semibold text-white sm:text-lg">
              Time until flag-off
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-white/75">
              {EVENT_DATE_TIME_LABEL}
            </p>
          </div>
          <CountdownTimer
            targetTimestamp={EVENT_START_TIMESTAMP}
            eventDateLabel={EVENT_DATE_TIME_LABEL}
          />
        </div>
      </div>
    </section>
  );
}
