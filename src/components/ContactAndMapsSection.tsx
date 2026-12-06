import { Phone, MapPin, ArrowUpRight } from "lucide-react";

const COORDINATORS = [
  { role: "Chief Coordinator 1", phone: "+91 98421 00001" },
  { role: "Chief Coordinator 2", phone: "+91 98421 00002" },
  { role: "Student Coordinator 1", phone: "+91 98421 00003" },
  { role: "Student Coordinator 2", phone: "+91 98421 00004" },
];

const ROUTE_MAPS = [
  {
    title: "Cyclothon Adults",
    subtitle: "Open route map in Google Maps",
    href: "https://maps.app.goo.gl/X8roxug88GTawFa3A?g_st=aw",
  },
  {
    title: "Cyclothon Mini",
    subtitle: "Open route map in Google Maps",
    href: "https://maps.app.goo.gl/sVsnaoS3GLaFJB68A?g_st=aw",
  },
];

export function ContactAndMapsSection() {
  return (
    <section
      id="contact-maps"
      aria-labelledby="contact-maps-heading"
      className="py-16 md:py-24 bg-background border-t border-border"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Coordinators &amp; Route Maps
          </span>
          <h2
            id="contact-maps-heading"
            className="mt-2 text-3xl md:text-4xl font-light tracking-tight text-foreground"
          >
            Get in touch &amp; view routes
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Coordinators */}
          <div
            data-motion-surface
            className="rounded-card bg-surface border border-border p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="size-10 rounded-full bg-primary-tint flex items-center justify-center text-primary">
                <Phone size={18} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-foreground">
                  Event Coordinators
                </h3>
                <p className="text-xs text-muted">
                  Reach out for registration or event queries
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {COORDINATORS.map((coord) => (
                <a
                  key={coord.role}
                  href={`tel:${coord.phone.replace(/\s+/g, "")}`}
                  className="rounded-2xl border border-border bg-background p-4 hover:border-primary/40 hover:bg-primary-tint/40 motion-safe:transition-colors"
                >
                  <p className="text-xs font-medium text-muted">{coord.role}</p>
                  <p className="mt-1 text-base font-semibold text-foreground">
                    {coord.phone}
                  </p>
                </a>
              ))}
            </div>
          </div>

          {/* Route Maps */}
          <div
            data-motion-surface
            className="rounded-card bg-surface border border-border p-6 md:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="size-10 rounded-full bg-primary-tint flex items-center justify-center text-primary">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-foreground">
                    Google Maps Routes
                  </h3>
                  <p className="text-xs text-muted">
                    Navigate the official cyclothon courses
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                {ROUTE_MAPS.map((map) => (
                  <a
                    key={map.title}
                    href={map.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-border bg-background p-4 hover:border-primary/40 hover:bg-primary-tint/40 motion-safe:transition-colors"
                  >
                    <div>
                      <p className="text-base font-semibold text-foreground">
                        {map.title}
                      </p>
                      <p className="text-xs text-muted mt-0.5">{map.subtitle}</p>
                    </div>
                    <span className="size-9 rounded-full bg-primary-tint text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white motion-safe:transition-colors">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
