import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { formatCurrency } from "@/app/components/Currency";
import {
  editorialHotelsData,
  hotelCollectionData as text,
} from "@/app/data/homePageData";
import SectionHeading from "@/app/components/ui/SectionHeading";
import TrendingStays from "@/app/(home)/_components/TrendingStays";

// Full content width below xl, 8 of 12 columns from xl
const FEATURED_IMAGE_SIZES =
  "(min-width: 1280px) 54vw, (min-width: 1024px) 84vw, (min-width: 768px) 88vw, 94vw";

/**
 * "Stays that make every moment special": a large featured stay beside an
 * editorial panel, followed by the trending stays.
 *
 * Server Component; only TrendingStays (tabs, wishlist) runs on the client.
 */
export default function StayCollection() {
  const [featured] = editorialHotelsData;

  return (
    <section className="w-full overflow-hidden bg-[var(--background)] pt-16 text-[var(--foreground)] transition-colors duration-500 lg:py-15">
      <div className="mb-5 lg:mb-10 flex flex-col gap-5 sm:mb-14 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <SectionHeading className="max-w-2xl">
            {text.heading}
            <br />
            <span className="italic text-[var(--primary)]">
              {text.highlightedHeading}
            </span>
          </SectionHeading>
        </div>
      </div>

      {featured && (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12 lg:gap-6">
          {/* Featured stay */}
          <div className="group relative min-h-[390px] sm:min-h-[350px] lg:min-h-[420px] overflow-hidden rounded-3xl lg:rounded-4xl xl:col-span-8 lg:rounded-[36px]">
            <Image
              src={featured.image}
              alt={featured.name}
              fill
              sizes={FEATURED_IMAGE_SIZES}
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10" />

            <div className="absolute left-3 lg:left-5 top-3 lg:top-5 sm:left-8 sm:top-8">
              <span className="rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[9px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-md">
                {text.featuredLabel}
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 lg:gap-5 p-4 text-white sm:flex-row sm:items-end sm:justify-between sm:p-8">
              <div>
                <p className="mb-2 flex items-center gap-2 text-xs text-white/75">
                  <MapPin size={14} />
                  {featured.location}
                </p>

                <h3
                  className={`${cormorant.className} text-3xl font-medium sm:text-4xl lg:text-5xl`}
                >
                  {featured.name}
                </h3>

                <div className="mt-1 flex items-center gap-2 text-sm text-white/80">
                  <span
                    aria-hidden="true"
                    className="tracking-wider text-amber-300"
                  >
                    {"★".repeat(Math.floor(featured.rating))}
                  </span>
                  <span>{featured.rating} / 5</span>
                </div>
              </div>

              <div className="shrink-0 sm:text-right">
                <p className="text-xs text-white/65">{text.priceLabel}</p>
                <p
                  className={`${cormorant.className} text-3xl font-semibold sm:text-4xl`}
                >
                  {formatCurrency(featured.price)}
                </p>
                <p className="text-[10px] text-white/65">{text.perNightLabel}</p>
              </div>
            </div>
          </div>

          {/* Editorial side panel */}
          <div className="flex w-full flex-col justify-between rounded-3xl lg:rounded-4xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-8 xl:col-span-4 lg:rounded-[36px] lg:p-9">
            <div>
              <h3
                className={`${cormorant.className} text-4xl font-medium leading-none lg:leading-tight sm:text-5xl`}
              >
                {text.panelHeading} <br className="hidden lg:block" />
                <span className="italic">{text.panelHighlightedHeading}</span>
              </h3>

              <p className="mt-2 lg:mt-5 max-w-sm text-sm leading-6 lg:leading-7 text-[var(--foreground)]/60">
                {text.collectionDescription}
              </p>
            </div>

            <div className="mt-5 lg:mt-10">
              <div className="mb-3 lg:mb-5 h-px w-full bg-[var(--border)]" />

              <div className="flex items-center justify-between">
                <div>
                  <p className={`${cormorant.className} text-3xl font-medium`}>
                    {editorialHotelsData.length.toString().padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-widest text-[var(--foreground)]/50">
                    {text.handpickedLabel}
                  </p>
                </div>

                <div className="flex -space-x-3">
                  {editorialHotelsData.slice(0, 3).map((hotel) => (
                    <Image
                      key={hotel.id}
                      src={hotel.image}
                      alt=""
                      width={44}
                      height={44}
                      className="h-11 w-11 rounded-full border-[3px] border-[var(--surface)] object-cover"
                    />
                  ))}
                </div>
              </div>

              <Link
                href={text.ctaHref}
                className="group mt-5 flex w-full items-center justify-between rounded-full bg-[var(--primary)] px-5 py-3 text-xs font-medium text-[var(--on-primary)] transition-all duration-300 hover:brightness-90 lg:mt-7 lg:py-4 lg:text-sm"
              >
                {text.ctaLabel}
                <ArrowUpRight
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  size={19}
                />
              </Link>
            </div>
          </div>
        </div>
      )}

      {editorialHotelsData.length > 1 && <TrendingStays />}
    </section>
  );
}
