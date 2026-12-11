import Link from "next/link";
import { ArrowUpRight, FileText, ShieldCheck } from "lucide-react";
import {
  termsPageContent,
  termsSections,
} from "@/app/data/termsAndConditionsData";

/**
 * Sticky sidebar listing every section as an in-page link, with a short
 * "need more information?" contact prompt underneath. Static.
 */
export default function TermsTableOfContents() {
  const { tocLabel, help } = termsPageContent.contents;

  return (
    <aside className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-7 text-[var(--foreground)] transition-colors duration-300 lg:sticky lg:top-8">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
          {tocLabel}
        </span>

        <FileText size={16} className="text-[var(--primary)]" />
      </div>

      <div className="mt-7 space-y-1">
        {termsSections.map((section) => (
          <a
            key={section.id}
            href={`#section-${section.id}`}
            className="group flex items-center gap-3 border-b border-[var(--border)] py-3 text-xs text-[var(--foreground)]/65 transition-colors hover:text-[var(--primary)]"
          >
            <span className="w-6 text-[9px] tabular-nums text-[var(--primary)]/70">
              {section.id}
            </span>

            <span className="flex-1">{section.title}</span>

            <ArrowUpRight
              size={13}
              className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
            />
          </a>
        ))}
      </div>

      <div className="mt-4 pt-6">
        <div className="flex items-center gap-2 text-[var(--primary)]">
          <ShieldCheck size={16} />

          <span className="text-[9px] font-semibold uppercase tracking-[0.15em]">
            {help.title}
          </span>
        </div>

        <p className="mt-3 text-xs leading-6 text-[var(--foreground)]/55">
          {help.description}
        </p>

        <Link
          href="/contact-us"
          className="group mt-4 inline-flex items-center gap-2 text-xs text-[var(--primary)] transition-opacity hover:opacity-70"
        >
          {help.linkText}{" "}
          <ArrowUpRight
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            size={13}
          />
        </Link>
      </div>
    </aside>
  );
}
