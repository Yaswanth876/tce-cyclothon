
import { Fragment } from "react";
import { eventConfig } from "@/data/eventConfig";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { FooterCountdown } from "./FooterCountdown";
import { FooterGrid } from "./FooterGrid";
import { getRegistration } from "@/lib/registration";

const FOOTER_LINKS = [
  { label: "Mission", href: "#mission" },
  // Temporarily hidden until official sponsor details are confirmed.
  // { label: "Sponsors", href: "#sponsors" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact-maps" },
  { label: "Back to top", href: "#" },
];

const DEVELOPER_CREDITS = [
  { name: "Yaswanth V", href: "https://www.linkedin.com/in/yaswanthv876" },
  { name: "Vishwajith G S", href: "https://www.linkedin.com/in/vishwajithgs" },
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
                <li
                  key={`${label}-${href}`}
                  className={href === "#" ? "hidden shrink-0 sm:block" : "shrink-0"}
                >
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

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-0 pb-2 text-center sm:px-10 sm:pb-5 md:px-16 lg:px-24">
          <p className="flex flex-col items-center justify-center text-sm leading-relaxed sm:flex-row sm:flex-wrap sm:gap-x-1.5">
            <span className="text-white/80">Designed &amp; developed by</span>
            <span className="inline-flex flex-wrap items-center justify-center gap-x-1.5">
              {DEVELOPER_CREDITS.map(({ name, href }, index) => (
                <Fragment key={name}>
                  {index > 0 && (
                    <span aria-hidden="true" className="select-none text-white/60">
                      ·
                    </span>
                  )}
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-credit-link inline-flex min-h-11 items-center font-bold text-white transition-colors duration-200 hover:text-soft-mint focus-visible:text-soft-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-soft-mint sm:min-h-0 motion-reduce:transition-none"
                  >
                    {name}
                  </a>
                </Fragment>
              ))}
            </span>
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-white/60 sm:mt-1.5">
            © {event.isoDate.slice(0, 4)} {event.name}. All rights reserved.
          </p>
        </div>

        <div className="relative z-10 flex justify-center px-4 pb-3 sm:hidden">
          <a
            href="#"
            className="inline-flex min-h-11 items-center gap-1.5 px-3 text-xs font-medium text-white/80 no-underline transition-colors hover:text-soft-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-soft-mint motion-reduce:transition-none"
          >
            <ArrowUp size={13} aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>

      </div>
    </footer>
  );
}
