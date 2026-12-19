import dynamic from "next/dynamic";
import { ArrowUpRight, MessageCircle } from "lucide-react";

const FaqExplorer = dynamic(() =>
  import("./FaqExplorer").then((mod) => mod.FaqExplorer)
);

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-background px-gutter py-section"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] lg:gap-16 xl:gap-24">
        <div>
          <h2
            id="faq-heading"
            className="text-[clamp(1.75rem,9vw,2.25rem)] font-light leading-[1.02] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            <span className="block">            Answers before</span>
            <span className="block text-muted">you ride.</span>
          </h2>

          <a
            href="mailto:cyclothon@tce.edu"
            aria-label="Email the TCE Cyclothon team"
            className="ui-card ui-card--tint ui-card--interactive group mt-9 flex min-h-24 w-full max-w-sm items-center gap-4 px-5 py-5"
          >
            <span
              aria-hidden="true"
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface text-forest-green"
            >
              <MessageCircle size={22} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-foreground">
                Contact the organizers
              </span>
              <span className="mt-1 block text-sm text-muted">
                Email the team
              </span>
            </span>
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="shrink-0 text-forest-green transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </a>
        </div>

        <FaqExplorer />
      </div>
    </section>
  );
}
