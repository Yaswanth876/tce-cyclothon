"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { ScrollCyclistProgress } from "./ScrollCyclistProgress";
import { getRegistration } from "@/lib/registration";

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

export function Navbar({
  navLinks = DEFAULT_NAV_LINKS,
}: NavbarProps = {}) {
  const { href: registerHref, label } = getRegistration();
  const toggle = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const links = header.current?.querySelectorAll<HTMLAnchorElement>("nav li a");
    if (!links) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach((link) => {
          if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    }, { rootMargin: "-40% 0px -55% 0px" });

    const hero = document.getElementById("hero");
    if (hero) observer.observe(hero);
    for (const { href } of navLinks) {
      if (!href.startsWith("#")) continue;
      const section = document.getElementById(href.slice(1));
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [navLinks]);

  useEffect(() => {
    if (!menuOpen) return;

    const button = toggle.current;
    const panel = drawer.current;
    if (!button || !panel) return;

    const desktop = window.matchMedia("(min-width: 80rem)");
    const close = () => setMenuOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;
      const links = panel.querySelectorAll("a");
      const lastLink = links.item(links.length - 1);
      if (event.shiftKey && document.activeElement === button && lastLink) {
        event.preventDefault();
        lastLink.focus();
      } else if (!event.shiftKey && document.activeElement === lastLink) {
        event.preventDefault();
        button.focus();
      }
    };

    const onOutsideClick = (event: globalThis.MouseEvent) => {
      if (event.target instanceof Node && !button.contains(event.target) && !panel.contains(event.target)) {
        close();
      }
    };

    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    button.focus({ preventScroll: true });
    desktop.addEventListener("change", close);
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onOutsideClick);
    return () => {
      document.documentElement.style.overflow = previousRootOverflow;
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", close);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onOutsideClick);
      button.focus({ preventScroll: true });
    };
  }, [menuOpen]);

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
            className={cn(
              mobile
                ? "flex min-h-12 w-full items-center rounded-xl px-3 py-3 text-[15px] font-semibold transition-[background-color,color,transform] duration-200 motion-safe:hover:translate-x-1 hover:bg-primary-tint hover:text-forest-green focus-visible:outline-none focus-visible:bg-primary-tint motion-reduce:transition-none"
                : "inline-flex min-h-11 min-w-11 items-center rounded-full px-3.5 py-2 text-sm font-medium transition-[background-color,color,transform] duration-200 motion-safe:hover:-translate-y-px hover:bg-background hover:text-foreground motion-reduce:transition-none",
              mobile ? "text-foreground" : "text-foreground/70",
              "aria-[current=location]:bg-forest-green aria-[current=location]:text-white aria-[current=location]:hover:bg-forest-green aria-[current=location]:hover:text-white"
            )}
          >
            {label}
          </Link>
        </li>
      );
    });

  return (
    <header
      ref={header}
      className="sticky top-0 z-50 w-full border-b border-border bg-white transition-[background-color,box-shadow,border-color] duration-300 data-scrolled:shadow-card lg:data-scrolled:bg-white/95 lg:data-scrolled:backdrop-blur-md motion-reduce:transition-none"
    >
      <div
        className="mx-auto flex max-w-[1440px] items-center justify-between px-4 pt-1 pb-11 sm:px-8 lg:px-16 lg:pt-2"
      >
        <a
          href="#hero"
          className="group flex min-h-11 shrink-0 items-center"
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
            className="group ui-button ui-button--primary hidden whitespace-nowrap md:inline-flex"
          >
            {label}{" "}
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              ↗
            </span>
          </a>

          <button
            ref={toggle}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex ui-button ui-button--quiet ui-button--icon xl:hidden"
          >
            <span className={cn("inline-flex motion-safe:transition-transform", menuOpen && "motion-safe:rotate-90")}>
              {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-full z-40 h-dvh touch-none bg-foreground/20 xl:hidden"
        />
      )}
      <div
        ref={drawer}
        id="mobile-nav-drawer"
        hidden={!menuOpen}
        className={cn(
          "absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain border-t border-border bg-white shadow-card xl:hidden",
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
              onClick={(event) => handleMobileLinkClick(event, registerHref)}
              className="inline-flex ui-button ui-button--primary w-full"
            >
              {label} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </div>
      <ScrollCyclistProgress />
    </header>
  );
}

export default Navbar;
