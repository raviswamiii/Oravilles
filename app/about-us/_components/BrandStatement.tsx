import Image from "next/image";
import { cormorant } from "@/app/lib/fonts";
import { BRAND_NAME } from "@/app/lib/brand";
import { aboutUsBrandStatement } from "@/app/data/aboutUsData";

/**
 * Rounded full-width image band with the brand statement over a dark
 * overlay. Static Server Component.
 */
export default function BrandStatement() {
  return (
    <section className="relative overflow-hidden rounded-3xl lg:mx-8 lg:rounded-[40px]">
      <div className="absolute inset-0">
        <Image
          src={aboutUsBrandStatement.backgroundImage.src}
          alt={aboutUsBrandStatement.backgroundImage.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[420px] max-w-4xl flex-col items-center justify-center px-6 py-20 text-center text-white sm:min-h-[550px] lg:min-h-[620px]">
        <h2
          className={`${cormorant.className} text-5xl font-medium leading-[1.05] sm:text-6xl lg:text-7xl`}
        >
          {aboutUsBrandStatement.heading}
          <span className="block italic text-white/75">
            {aboutUsBrandStatement.highlightedHeading}
          </span>
        </h2>

        <p className="mt-7 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
          {aboutUsBrandStatement.description}
        </p>

        <div className="mt-9 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/80">
          <span className="h-px w-9 bg-white/60" />
          {BRAND_NAME}
          <span className="h-px w-9 bg-white/60" />
        </div>
      </div>
    </section>
  );
}
