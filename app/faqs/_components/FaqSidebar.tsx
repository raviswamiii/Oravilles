import Link from "next/link";
import { Fragment } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { faqsPageContent } from "@/app/data/faqsData";

/**
 * Sticky aside beside the questions: the "happy to help" contact card and
 * quick links to related pages. Static; rendered on the server and passed
 * into the interactive help desk.
 */
export default function FaqSidebar() {
  const { contactCard, quickInformation } = faqsPageContent;

  return (
    <aside className="lg:sticky lg:top-28 lg:col-span-4">
      <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9">
        <div className="pointer-events-none absolute -right-8 -top-8 text-[150px] leading-none text-[var(--primary)]/[0.055]">
          ✳
        </div>

        <div className="relative">
          <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--primary)]/25 bg-[var(--primary)]/10 text-[var(--primary)]">
            <MessageCircle size={21} strokeWidth={1.5} />
          </div>

          <h3
            className={`${cormorant.className} text-4xl font-medium leading-[1.05] sm:text-5xl`}
          >
            {contactCard.heading}
            <span className="block italic text-[var(--primary)]">
              {contactCard.highlightedHeading}
            </span>
          </h3>

          <p className="mt-5 text-sm leading-7 text-[var(--foreground)]/55">
            {contactCard.description}
          </p>

          <div className="my-8 h-px w-full bg-[var(--border)]" />

          <Link
            href="/contact-us"
            className="group flex w-full items-center justify-between rounded-full bg-[var(--primary)] px-5 py-4 text-sm font-medium text-[var(--on-primary)] transition-all duration-300 hover:brightness-90"
          >
            {contactCard.ctaText}
            <span className="flex h-8 w-8 items-center justify-center rounded-full">
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </Link>
        </div>
      </div>

      {/* Additional Links */}
      <div className="mt-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
        <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--foreground)]/45">
          {quickInformation.heading}
        </p>

        <div className="space-y-4">
          {quickInformation.links.map((link, index) => (
            <Fragment key={link.href}>
              {index > 0 && <div className="h-px bg-[var(--border)]" />}

              <Link
                href={link.href}
                className="group flex items-center justify-between text-sm text-[var(--foreground)]/70 transition-colors hover:text-[var(--primary)]"
              >
                {link.label}
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </Fragment>
          ))}
        </div>
      </div>
    </aside>
  );
}
