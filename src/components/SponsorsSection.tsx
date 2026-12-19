import Image from "next/image";
import { Building2 } from "lucide-react";
import { eventConfig } from "@/data/eventConfig";

export function SponsorsSection() {
  const { sponsors } = eventConfig;
  const tiers = [
    { id: "title-sponsors", title: "Title sponsors", members: sponsors.titleSponsors },
    { id: "event-partners", title: "Event partners", members: sponsors.eventPartners },
  ];

  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="scroll-mt-24 border-t border-border bg-background px-gutter py-section"
    >
      <div className="mx-auto max-w-7xl">
        <header data-motion-reveal="stagger" className="mb-12 max-w-3xl">
          <h2
            id="sponsors-heading"
            className="text-[clamp(1.625rem,8vw,1.875rem)] font-light leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl"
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
            data-motion-surface
            className="group ui-card ui-card--dark grid items-center gap-6 p-5 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] sm:p-8"
          >
            <div className="flex min-h-28 overflow-hidden items-center justify-center rounded-panel bg-white px-5 py-5 sm:px-7">
              <Image
                src={sponsors.organizingInstitution.logoUrl}
                alt="Thiagarajar College of Engineering and institutional marks"
                width={938}
                height={241}
                loading="lazy"
                sizes="(min-width: 1280px) 500px, (min-width: 640px) 45vw, 70vw"
                className="h-auto w-full max-w-[500px] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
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
          {tiers.map(({ id, title, members }) => {
            const visible = members.filter(({ logoUrl }) => logoUrl && !logoUrl.includes("placeholder"));
            if (!visible.length) return null;

            return (
              <section key={id} aria-labelledby={id}>
                <h3 id={id} className="mb-5 text-xl font-semibold text-deep-green">
                  {title}
                </h3>
                <ul data-motion-reveal="stagger" className="grid gap-4 sm:grid-cols-2">
                  {visible.map(({ name, logoUrl, tier }) => (
                    <li key={logoUrl}>
                      <article
                        data-motion-surface
                        className={`ui-card flex min-h-36 items-center gap-3 p-5 ${tier === "title" ? "border-t-2 border-t-energy-gold" : ""}`}
                      >
                        <Image src={logoUrl} alt="" width={64} height={64} sizes="64px" loading="lazy" className="size-16 object-contain" />
                        <h4 className="text-sm font-semibold text-foreground">{name}</h4>
                      </article>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

      </div>
    </section>
  );
}
