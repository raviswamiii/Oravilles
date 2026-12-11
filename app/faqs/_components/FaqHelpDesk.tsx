"use client";

import { useState, type ReactNode } from "react";
import { Sparkles } from "lucide-react";
import {
  ALL_FAQ_CATEGORY,
  faqsPageContent,
  faqsPageData,
} from "@/app/data/faqsData";
import SectionHeading from "@/app/components/ui/SectionHeading";
import FaqFilters from "@/app/faqs/_components/FaqFilters";
import FaqItem from "@/app/faqs/_components/FaqItem";
import FaqEmptyState from "@/app/faqs/_components/FaqEmptyState";

// The first question starts open so the page never looks empty
const INITIAL_OPEN_QUESTION = 1;

/**
 * The interactive FAQ "help desk": heading with a live count, search,
 * category tabs and the accordion. Owns the search text, the active
 * category and which question is open; the visible list is derived.
 * `sidebar` is rendered on the server and slotted into the layout.
 */
export default function FaqHelpDesk({ sidebar }: { sidebar: ReactNode }) {
  const [activeCategory, setActiveCategory] = useState(ALL_FAQ_CATEGORY);
  const [searchQuery, setSearchQuery] = useState("");
  const [openQuestion, setOpenQuestion] = useState<number | null>(
    INITIAL_OPEN_QUESTION,
  );

  const { faqSection, bottomNote } = faqsPageContent;
  const query = searchQuery.toLowerCase().trim();

  const filteredFAQs = faqsPageData.filter((faq) => {
    const matchesCategory =
      activeCategory === ALL_FAQ_CATEGORY || faq.category === activeCategory;

    const matchesSearch =
      !query ||
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query) ||
      faq.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  // Changing the filter collapses everything, since the open one may vanish
  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setOpenQuestion(null);
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    setOpenQuestion(null);
  };

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory(ALL_FAQ_CATEGORY);
    setOpenQuestion(INITIAL_OPEN_QUESTION);
  };

  return (
    <section className="py-10 lg:py-15">
      <div className="mx-auto max-w-[1250px]">
        {/* Section Header */}
        <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionHeading className="leading-[0.95]">
              {faqSection.heading}
            </SectionHeading>

            <p className="mt-3 max-w-md text-xs leading-6 text-[var(--foreground)]/55 sm:text-sm">
              {faqSection.description}
            </p>
          </div>

          <p className="text-xs text-[var(--foreground)]/45">
            {filteredFAQs.length.toString().padStart(2, "0")}{" "}
            {faqSection.countSuffix}
          </p>
        </div>

        <FaqFilters
          searchQuery={searchQuery}
          onSearchChange={handleSearch}
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          {sidebar}

          <div className="lg:col-span-8">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--foreground)]/45">
                {activeCategory === ALL_FAQ_CATEGORY
                  ? faqSection.allQuestionsTitle
                  : activeCategory.toUpperCase()}
              </p>

              <span className="text-[10px] text-[var(--foreground)]/40">
                {filteredFAQs.length} {faqSection.resultsSuffix}
              </span>
            </div>

            <div className="border-t border-[var(--border)]">
              {filteredFAQs.length > 0 ? (
                filteredFAQs.map((faq, index) => {
                  const isOpen = openQuestion === faq.id;

                  return (
                    <FaqItem
                      key={faq.id}
                      faq={faq}
                      index={index}
                      isOpen={isOpen}
                      onToggle={() => setOpenQuestion(isOpen ? null : faq.id)}
                    />
                  );
                })
              ) : (
                <FaqEmptyState onReset={resetFilters} />
              )}
            </div>

            {filteredFAQs.length > 0 && (
              <div className="mt-7 flex items-start gap-3 rounded-2xl bg-[var(--surface)] px-5 py-4">
                <Sparkles
                  size={17}
                  className="mt-0.5 shrink-0 text-[var(--primary)]"
                />

                <p className="text-xs leading-6 text-[var(--foreground)]/55">
                  {bottomNote}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
