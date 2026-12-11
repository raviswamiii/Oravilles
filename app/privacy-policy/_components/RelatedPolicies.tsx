import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import {
  privacyRelatedHeading,
  privacyRelatedLinks,
} from "@/app/data/privacyPolicyData";
import SectionHeading from "@/app/components/ui/SectionHeading";

// The first card sits left of a divider on md+, the second to its right
const cardSideClasses = [
  "border-b border-[var(--border)] md:border-b-0 md:border-r md:py-8 md:pr-10",
  "md:py-8 md:pl-10",
];

/** Two link cards to the other policy pages. Static. */
export default function RelatedPolicies() {
  return (
    <section className="py-10 lg:py-15">
      <div className="mx-auto max-w-[1350px]">
        <div className="mb-8 sm:mb-10">
          <SectionHeading>{privacyRelatedHeading}</SectionHeading>
        </div>

        <div className="grid grid-cols-1 gap-0 border-y border-[var(--border)] md:grid-cols-2">
          {privacyRelatedLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={`group flex items-center justify-between gap-5 py-7 transition-colors hover:text-[var(--primary)] ${
                cardSideClasses[index] ?? cardSideClasses[1]
              }`}
            >
              <div className="min-w-0">
                <h3 className={`${cormorant.className} text-2xl sm:text-3xl`}>
                  {link.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-[var(--foreground)]/50">
                  {link.description}
                </p>
              </div>

              <ArrowUpRight
                size={20}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
