import { Search, X } from "lucide-react";
import { blogPageData, categories } from "@/app/data/blogPostsData";

type JournalFiltersProps = {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
};

/**
 * Category tabs and the search box above the journal grid. Controlled by
 * JournalCollection; holds no state.
 */
export default function JournalFilters({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}: JournalFiltersProps) {
  const { searchPlaceholder, clearSearchLabel } = blogPageData.latestStories;

  return (
    <div className="flex flex-col gap-5 border-y border-[var(--border)] py-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-center gap-6 overflow-x-auto hide-scrollbar">
        {categories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={`relative shrink-0 pb-2 text-[11px] font-medium transition-colors duration-300 ${
                isActive
                  ? "text-[var(--primary)]"
                  : "text-[var(--foreground)]/50 hover:text-[var(--foreground)]"
              }`}
            >
              {category}

              {isActive && (
                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[var(--primary)]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="flex w-full items-center gap-3 pb-2 lg:w-[230px]">
        <Search size={16} className="shrink-0 text-[var(--primary)]" />

        <input
          type="text"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className="w-full bg-transparent text-xs text-[var(--foreground)] outline-none placeholder:text-[var(--foreground)]/40"
        />

        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label={clearSearchLabel}
            className="text-[var(--foreground)]/50 hover:text-[var(--primary)]"
          >
            <X size={15} />
          </button>
        )}
      </div>
    </div>
  );
}
