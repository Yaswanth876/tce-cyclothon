import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { eventConfig } from "@/data/eventConfig";

const ROUTE_MAPS = [
  {
    title: "Men’s ride",
    subtitle: `${eventConfig.routes[0].category} route`,
    href: "https://maps.app.goo.gl/X8roxug88GTawFa3A?g_st=aw",
  },
  {
    title: "Women & Kids’ ride",
    subtitle: `${eventConfig.routes[1].category} route`,
    href: "https://maps.app.goo.gl/sVsnaoS3GLaFJB68A?g_st=aw",
  },
];

export function ContactAndMapsSection() {
  return (
    <section
      id="contact-maps"
      aria-labelledby="contact-maps-heading"
      className="border-t border-border bg-background px-gutter py-section"
    >
      <div className="mx-auto max-w-7xl">
        <div
          data-motion-reveal="stagger"
          className="grid gap-14 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-20"
        >
          <div className="max-w-xl">
            <h2
              id="contact-maps-heading"
              className="text-[clamp(1.875rem,9vw,2.8rem)] sm:text-[clamp(2.8rem,5vw,4.5rem)] font-light leading-[0.98] tracking-[-0.06em] text-foreground"
            >
              Contact the team
              <span className="mt-1 block text-primary">We&apos;re here to help.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
              Get help with event details and route information.
            </p>
            <a
              href="mailto:cyclothon@tce.edu"
              className="group mt-8 inline-flex min-h-12 items-center gap-3 border-b border-forest-green/25 pb-3 text-sm font-semibold text-foreground transition-colors hover:border-forest-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-green"
            >
              <Mail
                size={18}
                aria-hidden="true"
                className="shrink-0 text-forest-green"
              />
              <span className="ui-link-label">cyclothon@tce.edu</span>
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="text-forest-green transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
          </div>

          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {eventConfig.coordinatorGroups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-4 text-sm font-semibold text-muted">
                  {group.title}
                </h3>
                <ul className="border-t border-border">
                  {group.contacts.map((contact) => (
                    <li key={contact.role} className="border-b border-border">
                      {eventConfig.isOfficialDetailsConfirmed ? (
                        <a
                          href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                          aria-label={`Call ${contact.role} at ${contact.phone}`}
                          className="group flex min-h-[76px] items-center justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forest-green"
                        >
                          <span className="min-w-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none">
                            <span className="block text-sm font-semibold text-foreground transition-colors group-hover:text-forest-green">
                              {contact.role}
                            </span>
                            <span className="mt-1 block text-sm text-muted">
                              {contact.phone}
                            </span>
                          </span>
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-tint text-forest-green transition-[background-color,color,transform] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:bg-forest-green group-hover:text-white motion-reduce:transition-none">
                            <Phone size={15} aria-hidden="true" />
                          </span>
                        </a>
                      ) : (
                        <div className="py-4 text-sm">
                          <p className="font-semibold">{contact.role}</p>
                          <p className="mt-1 text-muted">{contact.phone} · Coming soon</p>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div
          data-motion-reveal="fade"
          className="mt-16 border-t border-border pt-8 lg:mt-20"
        >
          <div className="grid gap-5 sm:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] sm:gap-10 lg:gap-20">
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Route maps
              </h3>
              <p className="mt-1 text-sm text-muted">
                View the route maps.
              </p>
            </div>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {ROUTE_MAPS.map((map) => (
                <li key={map.title} className="border-b border-border">
                  <a
                    href={map.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[68px] items-center justify-between gap-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forest-green"
                  >
                    <span className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none">
                      <span className="block text-sm font-semibold text-foreground transition-colors group-hover:text-forest-green">
                        {map.title}
                      </span>
                      <span className="mt-1 block text-sm text-muted">
                        {map.subtitle}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                      className="shrink-0 text-forest-green transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
