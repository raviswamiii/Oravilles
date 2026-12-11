import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { privacyContact } from "@/app/data/privacyPolicyData";

/** Full-bleed "Questions about your privacy?" band with a contact link. Static. */
export default function PrivacyContact() {
  return (
    <section className="relative left-1/2 flex w-screen -translate-x-1/2 bg-[var(--editorial-background)] px-[3vw] sm:px-[4vw] md:px-[6vw] lg:px-[8vw] xl:px-[10vw] py-10 lg:py-15">
      <div className="md:mx-auto grid max-w-[1350px] gap-10 sm:gap-12 lg:grid-cols-[1fr_0.7fr] lg:items-end">
        <div>
          <h2
            className={`${cormorant.className} text-[clamp(3rem,5vw,4.5rem)] font-medium leading-[0.95]`}
          >
            {privacyContact.heading[0]}
            <br />
            <span className="italic text-[var(--primary)]">
              {privacyContact.heading[1]}
            </span>
          </h2>
        </div>

        <div className="lg:pb-2">
          <p className="max-w-[390px] text-sm leading-7 text-[var(--foreground)]/65">
            {privacyContact.description}
          </p>

          <Link
            href="/contact-us"
            className="group mt-8 inline-flex items-center gap-4 border-b border-[var(--foreground)]/30 pb-3 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] sm:gap-5"
          >
            <Mail size={15} />
            {privacyContact.ctaText}
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
