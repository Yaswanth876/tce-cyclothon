
import { eventConfig } from "@/data/eventConfig";
import { ArrowUpRight, Bike } from "lucide-react";

const FOOTER_LINKS = [
  { label: "Mission", href: "#mission" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact-maps" },
  { label: "Back to top", href: "#" },
];

export function FooterSection() {
  const { event } = eventConfig;

  return (
    <footer className="bg-background px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="ui-card ui-card--dark mx-auto w-full overflow-hidden text-white">

        <div
          data-motion-reveal="stagger"
          className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-7 sm:gap-10 sm:px-10 sm:py-10 md:gap-12 md:px-16 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.6fr)] lg:gap-16 lg:px-24"
        >
          <div className="min-w-0">
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-light leading-[1.05] tracking-[-0.06em]">
              Pedal for change.
              <span className="mt-1 block text-soft-mint">
                Keep Madurai drug-free.
              </span>
            </h2>

            <p className="mt-6 max-w-xl break-words text-base leading-relaxed text-white/75 sm:mt-8 sm:text-lg lg:mt-10">
              Join the 2027 TCE Cyclothon in {event.city}. Choose the 21 KM
              Men’s ride or the 10 KM Women &amp; Kids ride.
            </p>

            <a
              href={event.registrationUrl}
              className="group inline-flex ui-button ui-button--secondary mt-8 w-full max-w-sm sm:mt-10 sm:w-fit lg:mt-12"
            >
              Register now
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
          </div>

          <div
            aria-hidden="true"
            className="group relative mx-auto size-40 sm:size-48 md:size-56 lg:size-64 xl:size-72"
          >
            <div className="footer-emblem-orbit relative size-full">
              <span className="absolute left-[5%] top-[5%] size-[48%] rounded-full bg-primary transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute right-[5%] top-[5%] size-[48%] rounded-full bg-soft-mint transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute bottom-[5%] left-[5%] size-[48%] rounded-full bg-energy-gold transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute bottom-[5%] right-[5%] size-[48%] rounded-full bg-white/90 transition-transform duration-500 group-hover:scale-105" />
            </div>
            <span className="absolute inset-[27%] flex items-center justify-center rounded-full border border-white/15 bg-deep-green transition-transform duration-300 group-hover:scale-105">
              <Bike
                strokeWidth={1.6}
                className="size-7 text-soft-mint transition-transform duration-300 group-hover:-rotate-6 sm:size-8 md:size-9 lg:size-[38px]"
              />
            </span>
          </div>
        </div>

        <div className="mx-6 border-t border-white/15 sm:mx-10 lg:mx-16" />

        <div
          data-motion-reveal="fade"
          className="mx-auto max-w-7xl px-4 py-3 sm:px-10 sm:py-5 md:px-16 lg:px-24"
        >
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-sm text-white/75 sm:gap-x-4">
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={`${label}-${href}`}>
                  <a
                    href={href}
                    className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-soft-mint motion-reduce:transition-none"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

      </div>
    </footer>
  );
}
