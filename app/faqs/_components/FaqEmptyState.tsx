import { Search } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { faqsPageContent } from "@/app/data/faqsData";

/** Shown in place of the list when no question matches. Stateless. */
export default function FaqEmptyState({ onReset }: { onReset: () => void }) {
  const { title, description, resetText } =
    faqsPageContent.faqSection.emptyState;

  return (
    <div className="flex flex-col items-center justify-center border-b border-[var(--border)] px-5 py-20 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
        <Search size={23} />
      </div>

      <h3 className={`${cormorant.className} text-3xl font-medium`}>{title}</h3>

      <p className="mt-3 max-w-xs text-xs leading-6 text-[var(--foreground)]/50">
        {description}
      </p>

      <button
        type="button"
        onClick={onReset}
        className="mt-6 text-xs font-medium text-[var(--primary)] underline underline-offset-4"
      >
        {resetText}
      </button>
    </div>
  );
}
