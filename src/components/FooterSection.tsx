
import { eventConfig } from "@/data/eventConfig";
import { ArrowUpRight } from "lucide-react";
import { FooterCountdown } from "./FooterCountdown";
import { FooterGrid } from "./FooterGrid";
import { getRegistration } from "@/lib/registration";

const FOOTER_LINKS = [
  { label: "Mission", href: "#mission" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact-maps" },
  { label: "Back to top", href: "#" },
];

export function FooterSection() {
  const { event } = eventConfig;
  const { label, href } = getRegistration();

  return (
    <footer className="relative z-10 px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="ui-card ui-card--dark relative mx-auto w-full overflow-hidden text-white">
        <FooterGrid />

        <div
          data-motion-reveal="stagger"
          className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center justify-items-center gap-x-4 gap-y-6 px-4 py-7 text-center sm:gap-x-8 sm:gap-y-8 sm:px-10 sm:py-10 md:gap-x-12 md:px-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:justify-items-start lg:gap-x-16 lg:gap-y-9 lg:px-24 lg:text-left"
        >
          <h2 className="min-w-0 text-[clamp(1.85rem,5vw,4rem)] font-light leading-[1.05] tracking-[-0.06em] lg:col-start-1">
            Pedal for purpose.
            <span className="mt-1.5 block text-[clamp(1.15rem,2.6vw,2rem)] leading-[1.2] tracking-[-0.03em] text-soft-mint sm:mt-2">
              Keep society drug-free.
            </span>
          </h2>

          <FooterCountdown
            targetTimestamp={event.startTimestamp}
            eventDateLabel={`${event.displayDate} · ${event.flagOffTime} IST`}
            className="min-w-0 justify-self-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:justify-self-end"
          />

          <a
            href={href}
            className="group inline-flex ui-button ui-button--secondary ui-button--small w-fit min-h-11 px-4 text-sm sm:px-5 lg:col-start-1 lg:justify-self-start"
          >
            {label}
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </a>
        </div>

        <div className="relative z-10 mx-4 border-t border-white/15 sm:mx-10 lg:mx-16" />

        <div
          data-motion-reveal="fade"
          className="relative z-10 mx-auto max-w-7xl px-2 py-2.5 sm:px-10 sm:py-5 md:px-16 lg:px-24"
        >
          <nav aria-label="Footer navigation">
            <ul className="scrollbar-hide flex flex-wrap items-center justify-center gap-x-1 overflow-x-auto whitespace-nowrap text-sm text-white/80 sm:gap-x-4">
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={`${label}-${href}`} className="shrink-0">
                  <a
                    href={href}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center px-1.5 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-soft-mint sm:px-2 motion-reduce:transition-none"
                  >
                    <span className="ui-link-label">{label}</span>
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
