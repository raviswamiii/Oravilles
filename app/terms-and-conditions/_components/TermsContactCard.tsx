import Link from "next/link";
import { ArrowUpRight, Headphones } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import {
  termsDocumentInfo,
  termsPageContent,
} from "@/app/data/termsAndConditionsData";

const labelClass =
  "text-[9px] uppercase tracking-[0.15em] text-[var(--foreground)]/45";

/** Legal contact details shown after the last section. Static. */
export default function TermsContactCard() {
  const copy = termsPageContent.contactCard;

  return (
    <div className="border border-[var(--border)] bg-[var(--surface)] p-7 text-[var(--foreground)] transition-colors duration-300 sm:p-10">
      <div className="flex items-center gap-3 text-[var(--primary)]">
        <Headphones size={19} />
      </div>

      <h3 className={`${cormorant.className} mt-5 text-4xl leading-tight`}>
        {copy.heading}
      </h3>

      <p className="mt-3 max-w-[500px] text-xs leading-7 text-[var(--foreground)]/60">
        {copy.description}
      </p>

      <div className="mt-7 grid gap-5 border-t border-[var(--border)] pt-6 sm:grid-cols-2">
        <div>
          <span className={labelClass}>{copy.businessNameLabel}</span>
          <p className="mt-2 text-sm">{termsDocumentInfo.businessName}</p>
        </div>

        <div>
          <span className={labelClass}>{copy.emailLabel}</span>
          <p className="mt-2 text-sm">{termsDocumentInfo.email}</p>
        </div>

        <div className="sm:col-span-2">
          <span className={labelClass}>{copy.addressLabel}</span>
          <p className="mt-2 text-sm">{termsDocumentInfo.registeredAddress}</p>
        </div>
      </div>

      <Link
        href="/contact-us"
        className="group mt-8 inline-flex items-center gap-3 rounded-sm bg-[var(--primary)] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--on-primary)] transition-opacity hover:opacity-80"
      >
        {copy.ctaText}{" "}
        <ArrowUpRight
          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          size={14}
        />
      </Link>
    </div>
  );
}
