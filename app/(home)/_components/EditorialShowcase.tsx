import { cormorant } from "@/app/lib/fonts";
import { BRAND_NAME } from "@/app/lib/brand";
import EditorialSlideshow from "@/app/(home)/_components/EditorialSlideshow";

/**
 * Full-bleed brand showcase: the large brand name over the story carousel.
 *
 * Server Component; the carousel (EditorialSlideshow) is the client island.
 */
export default function EditorialShowcase() {
  return (
    <section className="editorial-showcase relative left-1/2 flex w-screen -translate-x-1/2 flex-col items-center overflow-hidden px-5 pt-8 lg:pt-10 text-[var(--foreground)]">
      <div className="relative z-20 mx-auto mb-8 w-full max-w-[1400px] px-5 text-center sm:mb-10 lg:mb-8">
        <h2
          className={`${cormorant.className} whitespace-nowrap text-[13vw] font-medium leading-[0.9] tracking-tight sm:text-[11vw] lg:text-[100px] xl:text-[115px]`}
        >
          {BRAND_NAME}
        </h2>
      </div>

      <EditorialSlideshow />
    </section>
  );
}
