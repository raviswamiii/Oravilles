import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { contactUsPageData } from "@/app/data/contactUsData";

/** Image-backed closing card linking to the room collection. Static. */
export default function ContactClosing() {
  const { image, heading, highlight, ctaText, ctaHref } =
    contactUsPageData.closingSection;

  return (
    <section className="relative mx-auto max-w-[1400px] py-10 lg:pt-15">
      <div className="relative isolate overflow-hidden rounded-[32px] bg-[var(--surface)] px-6 py-20 text-center shadow-[0_25px_70px_rgba(0,0,0,0.10)] sm:rounded-[40px] sm:px-12 sm:py-28 lg:py-32">
        <div className="absolute inset-0 -z-10">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>

        <h2
          className={`${cormorant.className} mx-auto max-w-3xl text-5xl font-medium leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl`}
        >
          {heading}
          <span className="block italic text-[var(--primary)]">{highlight}</span>
        </h2>

        <Link
          href={ctaHref}
          className="group mt-8 inline-flex items-center gap-4 border-b border-[var(--primary)]/60 pb-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-white transition-colors hover:text-[var(--primary)]"
        >
          {ctaText}
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--primary)]/60 text-[var(--primary)] transition-all duration-300 group-hover:bg-[var(--primary)] group-hover:text-[var(--background)]">
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </span>
        </Link>
      </div>
    </section>
  );
}
