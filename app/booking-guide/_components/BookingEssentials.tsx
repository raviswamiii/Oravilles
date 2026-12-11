import Image from "next/image";
import { cormorant } from "@/app/lib/fonts";
import { bookingGuidePageData } from "@/app/data/bookingGuideData";
import SectionHeading from "@/app/components/ui/SectionHeading";

/** "A few things to keep in mind": image card plus numbered checklist. Static. */
export default function BookingEssentials() {
  const { essentials } = bookingGuidePageData;

  return (
    <section className="pb-10 lg:p-15">
      <div className="mx-auto grid max-w-[1250px] gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-24">
        <div className="relative min-h-[410px] lg:min-h-[480px] xl:min-h-[510px] overflow-hidden rounded-[24px]">
          <Image
            src={essentials.image}
            alt={essentials.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />

          <div className="absolute bottom-8 left-8 right-8 text-white sm:bottom-10 sm:left-10">
            <p
              className={`${cormorant.className} max-w-[350px] text-4xl leading-[1.05] sm:text-5xl`}
            >
              {essentials.imageTitle}
            </p>
          </div>
        </div>

        <div>
          <SectionHeading>
            {essentials.title}
            <br />
            <span className="italic">{essentials.highlightedTitle}</span>
          </SectionHeading>

          <p className="mt-6 max-w-[410px] text-sm leading-7 text-[var(--foreground)]/55">
            {essentials.description}
          </p>

          <div className="mt-10 border-t border-[var(--border)]">
            {essentials.items.map((item, index) => (
              <div
                key={item}
                className="flex items-start gap-5 border-b border-[var(--border)] py-5"
              >
                <span className="mt-0.5 text-[10px] tracking-[0.1em] text-[var(--primary)]">
                  0{index + 1}
                </span>
                <p className="text-xs leading-6 text-[var(--foreground)]/65 sm:text-sm">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
