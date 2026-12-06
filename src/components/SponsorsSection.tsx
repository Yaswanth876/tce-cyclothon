import Image from "next/image";
import { Building2, Handshake, Star } from "lucide-react";
import { eventConfig } from "@/data/eventConfig";

export function SponsorsSection() {
  const { sponsors } = eventConfig;

  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="scroll-mt-24 border-t border-border bg-background px-gutter py-section"
    >
      <div className="mx-auto max-w-7xl">
        <header data-motion-reveal="fade" className="mb-12 max-w-3xl">
          <h2
            id="sponsors-heading"
            className="text-3xl font-light leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            Meet our <span className="text-primary">partners</span>
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            Partner with TCE to support youth health and drug awareness in
            Madurai.
          </p>
        </header>

        <section
          aria-labelledby="organizing-institution-heading"
          className="mb-12"
        >
          <div className="mb-4 flex items-center gap-2">
            <Building2
              size={18}
              className="text-forest-green"
              aria-hidden="true"
            />
            <h3
              id="organizing-institution-heading"
              className="text-lg font-semibold text-deep-green"
            >
              Organizing institution
            </h3>
          </div>
          <article
            data-motion-reveal="fade"
            className="ui-card ui-card--dark grid items-center gap-6 p-5 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] sm:p-8"
          >
            <div className="flex min-h-28 items-center justify-center rounded-panel bg-white px-5 py-5 sm:px-7">
              <Image
                src={sponsors.organizingInstitution.logoUrl}
                alt="Thiagarajar College of Engineering and institutional marks"
                width={946}
                height={121}
                sizes="(min-width: 1280px) 500px, (min-width: 640px) 45vw, 70vw"
                className="h-auto w-full max-w-[500px]"
              />
            </div>
            <div>
              <h4 className="text-xl font-semibold leading-snug text-white sm:text-2xl">
                {sponsors.organizingInstitution.name}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Madurai, Tamil Nadu · Est. 1957 · NAAC A++ Grade
              </p>
            </div>
          </article>
        </section>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <section aria-labelledby="title-sponsors-heading">
            <div className="mb-5">
              <h3
                id="title-sponsors-heading"
                className="text-xl font-semibold text-deep-green"
              >
                Title sponsors
              </h3>
              <p className="mt-1 text-sm text-muted">
                Sponsor details coming soon
              </p>
            </div>
            <ul
              data-motion-reveal="stagger"
              className="grid gap-4 sm:grid-cols-2"
            >
              {sponsors.titleSponsors.map((sponsor, index) => (
                <li key={`${sponsor.tier}-${index}`}>
                  <article className="ui-card flex min-h-36 items-center gap-5 border-t-2 border-t-energy-gold p-6">
                    <Star
                      size={24}
                      className="shrink-0 text-energy-gold"
                      aria-hidden="true"
                    />
                    <h4 className="text-base font-semibold text-foreground">
                      {sponsor.name}
                    </h4>
                  </article>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="event-partners-heading">
            <div className="mb-5">
              <h3
                id="event-partners-heading"
                className="text-xl font-semibold text-deep-green"
              >
                Event partners
              </h3>
              <p className="mt-1 text-sm text-muted">
                Sponsor details coming soon
              </p>
            </div>
            <ul
              data-motion-reveal="stagger"
              className="grid grid-cols-2 gap-3"
            >
              {sponsors.eventPartners.map((partner, index) => (
                <li key={`${partner.tier}-${index}`}>
                  <article className="ui-card flex min-h-36 items-center gap-3 p-5">
                    <Handshake
                      size={20}
                      className="shrink-0 text-forest-green"
                      aria-hidden="true"
                    />
                    <h4 className="text-sm font-semibold text-foreground">
                      {partner.name}
                    </h4>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-12 flex flex-col gap-5 rounded-card border border-forest-green/15 bg-primary-tint p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h3 className="text-lg font-semibold text-deep-green">
              Sponsor inquiries
            </h3>
            <p className="mt-1 text-sm text-muted">
              <a
                href="mailto:cyclothon@tce.edu"
                className="text-forest-green underline-offset-4 hover:underline"
              >
                cyclothon@tce.edu
              </a>
            </p>
          </div>
          <a
            href="mailto:cyclothon@tce.edu"
            className="ui-button ui-button--primary inline-flex w-full sm:w-auto"
          >
            Sponsor the event
            <Handshake size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
