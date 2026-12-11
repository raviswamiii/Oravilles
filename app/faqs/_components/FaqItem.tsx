import { Minus, Plus } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import type { faqsPageData } from "@/app/data/faqsData";

type Faq = (typeof faqsPageData)[number];

type FaqItemProps = {
  faq: Faq;
  /** Position in the filtered list, shown as "01", "02"... */
  index: number;
  isOpen: boolean;
  onToggle: () => void;
};

/** One accordion row: numbered question button and its answer panel. */
export default function FaqItem({ faq, index, isOpen, onToggle }: FaqItemProps) {
  const answerId = `faq-answer-${faq.id}`;

  return (
    <div className="border-b border-[var(--border)]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={answerId}
        className="group flex w-full items-start gap-4 py-6 text-left sm:gap-6 sm:py-7"
      >
        <span className="pt-1 text-[10px] font-medium tracking-widest text-[var(--primary)]/70">
          {(index + 1).toString().padStart(2, "0")}
        </span>

        <span
          className={`${cormorant.className} flex-1 text-[22px] font-medium leading-snug transition-colors duration-300 sm:text-[27px] ${
            isOpen
              ? "text-[var(--primary)]"
              : "text-[var(--foreground)] group-hover:text-[var(--primary)]"
          }`}
        >
          {faq.question}
        </span>

        <span
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
            isOpen
              ? "rotate-180 border-[var(--primary)] bg-[var(--primary)] text-[var(--on-primary)]"
              : "border-[var(--border)] text-[var(--foreground)]/50 group-hover:border-[var(--primary)] group-hover:text-[var(--primary)]"
          }`}
        >
          {isOpen ? <Minus size={15} /> : <Plus size={15} />}
        </span>
      </button>

      <div id={answerId} hidden={!isOpen} className="pb-7 pl-8 sm:pl-12">
        <div className="max-w-[610px]">
          <p className="text-[13px] leading-[1.9] text-[var(--foreground)]/60 sm:text-sm sm:leading-8">
            {faq.answer}
          </p>

          <span className="mt-5 inline-block rounded-full border border-[var(--primary)]/20 bg-[var(--primary)]/[0.06] px-3 py-1.5 text-[9px] font-medium tracking-wider text-[var(--primary)]">
            {faq.category.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
}
