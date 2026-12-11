import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { termsPageContent } from "@/app/data/termsAndConditionsData";
import SectionHeading from "@/app/components/ui/SectionHeading";

/** "Other important details" cards linking to related pages. Static. */
export default function TermsRelatedLinks() {
  const { heading, description, links } = termsPageContent.related;

  return (
    <section className="bg-[var(--background)] transition-colors duration-300 py-10 lg:py-15">
      <div className="mx-auto max-w-[1250px]">
        <div className="flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-7 sm:flex-row sm:items-end">
          <div>
            <SectionHeading>{heading}</SectionHeading>
          </div>

          <p className="max-w-[300px] text-xs leading-6 text-[var(--foreground)]/60">
            {description}
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex min-h-[150px] items-center justify-between border border-[var(--border)] p-7 transition-colors hover:border-[var(--primary)] hover:bg-[var(--surface)]"
            >
              <div>
                <h3 className={`${cormorant.className} text-3xl`}>
                  {link.title}
                </h3>

                <p className="mt-2 text-xs text-[var(--foreground)]/60">
                  {link.description}
                </p>
              </div>

              <span className="group flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] transition-colors group-hover:border-[var(--primary)]">
                <ArrowUpRight
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  size={17}
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
