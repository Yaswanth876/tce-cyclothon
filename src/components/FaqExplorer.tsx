"use client";

import { useState } from "react";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { Search, X } from "lucide-react";
import { FAQ_CATEGORIES, FAQS, type FaqFilterId } from "@/data/faqData";
import { eventConfig } from "@/data/eventConfig";
import { FaqAccordion } from "./FaqAccordion";

const availableFaqs = FAQS.filter((faq) => eventConfig.isOfficialDetailsConfirmed || !faq.pending);
const categories = FAQ_CATEGORIES.filter(({ id }) =>
  id === "all" || availableFaqs.some((faq) => faq.category === id)
);

export function FaqExplorer() {
  const [activeCategory, setActiveCategory] =
    useState<FaqFilterId>("getting-started");
  const [query, setQuery] = useState("");
  const [resultsParent] = useAutoAnimate<HTMLDivElement>({
    duration: 220,
    easing: "ease-out",
  });
  const normalizedQuery = query.trim().toLowerCase();

  const filteredFaqs = availableFaqs.filter((faq) => {
    const matchesCategory =
      activeCategory === "all" || faq.category === activeCategory;
    const searchableText = `${faq.question} ${faq.answer}`.toLowerCase();
    return matchesCategory && searchableText.includes(normalizedQuery);
  });

  const clearFilters = () => {
    setQuery("");
    setActiveCategory("all");
  };

  return (
    <div className="min-w-0">
      <div className="ui-search-field group relative">
        <label className="sr-only" htmlFor="faq-search">
          Search FAQ questions and answers
        </label>
        <Search
          size={20}
          aria-hidden="true"
          className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-muted transition-colors duration-200 group-focus-within:text-forest-green motion-reduce:transition-none"
        />
        <input
          id="faq-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search FAQs"
          className="min-h-16 w-full rounded-full border border-border bg-surface py-4 pl-14 pr-12 text-base text-foreground placeholder:text-muted focus:border-forest-green/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 motion-reduce:transition-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear FAQ search"
            className="panel-switch-enter absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-primary-tint hover:text-forest-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mb-7 mt-5 px-1">
        <div
          role="group"
          aria-label="Filter questions by category"
          className="flex flex-wrap gap-x-3 gap-y-1 border-b border-border pb-1 sm:flex-nowrap sm:gap-x-4"
        >
          {categories.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className="ui-tab-button"
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {filteredFaqs.length}{" "}
        {filteredFaqs.length === 1 ? "question" : "questions"} found
      </p>

      {availableFaqs.length < FAQS.length && (
        <p className="mb-4 text-sm text-muted">Details coming soon</p>
      )}

      <div ref={resultsParent}>
        {filteredFaqs.length > 0 ? (
          <FaqAccordion items={filteredFaqs} />
        ) : (
          <div
            role="status"
            className="border-y border-border py-10 text-center sm:py-12"
          >
            <h3 className="text-lg font-light text-foreground">
              No matches
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              Try another search or choose a category.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex ui-button ui-button--quiet mt-5"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
