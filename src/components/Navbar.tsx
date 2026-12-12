"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { ScrollCyclistProgress } from "./ScrollCyclistProgress";
import { eventConfig } from "@/data/eventConfig";

export interface NavLinkItem {
  label: string;
  href: `#${string}` | string;
}

export interface BrandLogoItem {
  src: string;
  alt: string;
  visibilityClass?: string;
}

export interface NavbarProps {
  registerHref?: string;
  onRegisterClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  navLinks?: NavLinkItem[];
}

export const DEFAULT_NAV_LINKS: NavLinkItem[] = [
  { label: "Mission", href: "#mission" },
  { label: "Route", href: "#route" },
  { label: "Rider Kit", href: "#kit" },
  { label: "Gallery", href: "#gallery" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact-maps" },
];

export const DEFAULT_BRAND_LOGOS: BrandLogoItem[] = [
  {
    src: "/images/tce-logo.png",
    alt: "Thiagarajar College of Engineering",
  },
];

const DEFAULT_REGISTER_HREF = eventConfig.event.registrationUrl;

export function Navbar({
  registerHref = DEFAULT_REGISTER_HREF,
  onRegisterClick,
  navLinks = DEFAULT_NAV_LINKS,
}: NavbarProps = {}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 12);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const sectionIds = navLinks
      .filter(({ href }) => href.startsWith("#"))
      .map(({ href }) => href.slice(1));

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (!section) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      observer.observe(section);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, [navLinks]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const handleRegisterClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onRegisterClick?.(event);
  };

  const handleMobileLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) {
      setMenuOpen(false);
      return;
    }

    event.preventDefault();
    setMenuOpen(false);
    window.setTimeout(() => {
      const target = document.getElementById(href.slice(1));
      if (!target) return;

      if (window.location.hash !== href) {
        window.history.pushState(null, "", href);
      }

      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    }, 0);
  };

  const renderLinks = (mobile = false) =>
    navLinks.map(({ label, href }, index) => {
      const current = href.startsWith("#") && activeSection === href.slice(1);
      return (
        <li
          key={href}
          style={
            mobile && menuOpen
              ? { animationDelay: `${index * 35}ms` }
              : undefined
          }
          className={cn(mobile && menuOpen && "panel-switch-enter")}
        >
          <Link
            href={href}
            onClick={
              mobile
                ? (event) => handleMobileLinkClick(event, href)
                : undefined
            }
            aria-current={current ? "location" : undefined}
            className={cn(
              mobile
                ? "flex min-h-12 w-full items-center rounded-xl px-3 py-3 text-[15px] font-semibold transition-[background-color,color,transform] duration-200 motion-safe:hover:translate-x-1 hover:bg-primary-tint hover:text-forest-green focus-visible:outline-none focus-visible:bg-primary-tint motion-reduce:transition-none"
                : "rounded-full px-3.5 py-2 text-sm font-medium transition-[background-color,color,transform] duration-200 motion-safe:hover:-translate-y-px hover:bg-background hover:text-foreground motion-reduce:transition-none",
              current
                ? "bg-forest-green text-white hover:bg-forest-green hover:text-white"
                : mobile
                  ? "text-foreground"
                  : "text-foreground/70"
            )}
          >
            <span className="ui-link-label">{label}</span>
          </Link>
        </li>
      );
    });

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[background-color,box-shadow,border-color] duration-300 motion-reduce:transition-none",
        scrolled
          ? "border-border bg-white/95 shadow-card backdrop-blur-md"
          : "border-border bg-white"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[1440px] items-center justify-between px-4 pb-3 sm:px-8 lg:px-16",
          scrolled ? "h-20 lg:h-[92px]" : "h-[84px] lg:h-[108px]"
        )}
      >
        <a
          href="#hero"
          className="group flex shrink-0 items-center"
          aria-label="TCE Cyclothon home"
        >
          {DEFAULT_BRAND_LOGOS.map((logo, index) => (
            <Image
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              width={938}
              height={241}
              unoptimized
              preload={index === 0}
              sizes="(max-width: 639px) min(314px, calc(100vw - 100px)), 340px"
              className={cn(
                "h-10 w-auto max-w-[calc(100vw-100px)] object-contain transition-transform duration-300 motion-safe:group-hover:scale-[1.015] sm:h-12 sm:max-w-[340px] lg:h-14 motion-reduce:transition-none",
                scrolled && "lg:h-12",
                logo.visibilityClass
              )}
            />
          ))}
        </a>

        <nav aria-label="Main navigation" className="hidden xl:block">
          <ul className="flex items-center gap-1" role="list">
            {renderLinks()}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={registerHref}
            onClick={handleRegisterClick}
            className="group ui-button ui-button--primary hidden whitespace-nowrap xl:inline-flex"
          >
            Register now{" "}
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              ↗
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className={cn(
              "inline-flex ui-button ui-button--quiet ui-button--icon xl:hidden",
              menuOpen && "rotate-90"
            )}
          >
            {menuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        hidden={!menuOpen}
        className={cn(
          "absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border bg-white shadow-card xl:hidden",
          menuOpen && "nav-menu-enter"
        )}
      >
        <nav aria-label="Mobile navigation">
          <ul
            className="mx-auto flex max-w-[1440px] flex-col gap-1 px-4 py-4 sm:px-8"
            role="list"
          >
            {renderLinks(true)}
          </ul>
          <div className="mx-auto max-w-[1440px] px-4 pb-5 sm:px-8">
            <a
              href={registerHref}
              onClick={(event) => {
                handleRegisterClick(event);
                setMenuOpen(false);
              }}
              className="inline-flex ui-button ui-button--primary w-full"
            >
              Register now <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </div>
      <ScrollCyclistProgress />
    </header>
  );
}

export default Navbar;
