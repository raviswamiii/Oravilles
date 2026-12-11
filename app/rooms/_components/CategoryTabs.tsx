import { roomCategories, roomFilterContent } from "@/app/data/roomsPageData";

const TABS = [roomFilterContent.allCategories, ...roomCategories];

type CategoryTabsProps = {
  active: string;
  onSelect: (category: string) => void;
};

/** Horizontally scrolling "All Rooms / Deluxe / …" tabs. Stateless. */
export default function CategoryTabs({ active, onSelect }: CategoryTabsProps) {
  return (
    <div className="hide-scrollbar min-w-0 flex-1 overflow-x-auto">
      <div className="flex w-max gap-3 whitespace-nowrap">
        {TABS.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            className={`shrink-0 rounded-full px-5 py-3 text-[10px] font-medium transition-all duration-300 sm:px-7 sm:text-xs ${
              active === category
                ? "bg-[var(--primary)] text-[var(--on-primary)] shadow-md"
                : "border border-[var(--border)] text-[var(--foreground)]/65 hover:border-[var(--primary)] hover:text-[var(--primary)]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
