import {
  BedDouble,
  CalendarDays,
  CreditCard,
  MessageCircle,
  Search,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import { faqCategories, faqsPageContent } from "@/app/data/faqsData";

// Presentation only: one icon per category name from the data
const categoryIcons: Record<string, LucideIcon> = {
  "All Questions": Sparkles,
  Reservations: CalendarDays,
  "Your Stay": BedDouble,
  Payments: CreditCard,
  "Changes & Support": MessageCircle,
};

type FaqFiltersProps = {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
};

/**
 * Search bar and category pills above the FAQ list. Controlled by
 * FaqHelpDesk; holds no state.
 */
export default function FaqFilters({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
}: FaqFiltersProps) {
  const { searchPlaceholder, searchLabel, clearSearchLabel } =
    faqsPageContent.faqSection;

  return (
    <>
      {/* Search Bar */}
      <div className="mb-7 flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 transition-colors duration-300 focus-within:border-[var(--primary)]/60">
        <Search size={19} className="shrink-0 text-[var(--primary)]" />

        <input
          type="text"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchLabel}
          className="min-w-0 flex-1 bg-transparent text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground)]/35"
        />

        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label={clearSearchLabel}
            className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--foreground)]/50 transition hover:bg-[var(--background)] hover:text-[var(--primary)]"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Category Tabs */}
      <div className="mb-3 lg:mb-12 flex w-full items-center gap-2 overflow-x-auto hide-scrollbar pb-2">
        {faqCategories.map((category) => {
          const Icon = categoryIcons[category] ?? Sparkles;
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-3 text-xs transition-all duration-300 sm:px-5 ${
                isActive
                  ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--on-primary)] shadow-md shadow-[var(--primary)]/15"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]/60 hover:border-[var(--primary)]/50 hover:text-[var(--primary)]"
              }`}
            >
              <Icon size={14} strokeWidth={1.7} />
              {category}
            </button>
          );
        })}
      </div>
    </>
  );
}
