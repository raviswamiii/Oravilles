import { homeNewsletterData } from "@/app/data/homePageData";
import SectionHeading from "@/app/components/ui/SectionHeading";
import NewsletterForm from "@/app/(home)/_components/NewsletterForm";

/**
 * Newsletter section: two-line heading and the sign-up form.
 *
 * Server Component; the form (NewsletterForm) is the client island.
 */
export default function Newsletter() {
  return (
    <section className="relative flex w-full justify-center overflow-hidden bg-[var(--background)] px-5 py-12 text-[var(--foreground)] transition-colors duration-500 sm:py-24 lg:pb-18 lg:pt-28">
      <div className="@container w-full max-w-[750px]">
        {/* Two set lines everywhere; on phones the size tracks the
            container width so the longer first line always fits */}
        <SectionHeading className="max-w-[700px] max-sm:text-[min(2.25rem,calc(100cqw/9.9))]">
          <span className="block">{homeNewsletterData.title}</span>
          <span className="block">{homeNewsletterData.highlightedTitle}</span>
        </SectionHeading>

        <NewsletterForm />
      </div>
    </section>
  );
}
