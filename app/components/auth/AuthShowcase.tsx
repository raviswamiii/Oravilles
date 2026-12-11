import Image from "next/image";
import Link from "next/link";
import { cormorant } from "@/app/lib/fonts";
import { BRAND_NAME } from "@/app/lib/brand";
import { authShowcase, type AuthMode } from "@/app/data/authData";

/**
 * The left half of the auth pages on desktop: full-height hotel photo,
 * brand link and the page's one <h1>. Server Component, no state.
 */
export default function AuthShowcase({ mode }: { mode: AuthMode }) {
  return (
    <section className="hidden lg:block relative min-h-[260px] overflow-hidden sm:min-h-[320px] md:min-h-[380px] lg:min-h-screen">
      {/* Above the fold on desktop, so it is the page's LCP image */}
      <Image
        src={authShowcase.image.src}
        alt={authShowcase.image.alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="50vw"
        className="object-cover"
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#211912]/85 via-[#211912]/15 to-[#211912]/20" />

      {/* Brand */}
      <Link
        href="/"
        className="absolute left-5 top-5 z-10 flex items-center gap-2 text-white sm:left-8 sm:top-8 lg:left-10 lg:top-9"
      >
        <span className="text-2xl text-[#d6a16f]">✦</span>

        <span
          className={`${cormorant.className} text-2xl font-semibold tracking-wide sm:text-3xl`}
        >
          {BRAND_NAME}
        </span>
      </Link>

      {/* Editorial Content */}
      <div className="absolute bottom-6 left-5 right-5 z-10 text-white sm:bottom-10 sm:left-8 sm:right-8 md:bottom-12 lg:bottom-16 lg:left-14 lg:right-14">
        <h1
          className={`${cormorant.className} max-w-xl text-3xl font-medium leading-[1.08] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl`}
        >
          {authShowcase.heading[mode]}
        </h1>
      </div>
    </section>
  );
}
