import Image from "next/image";
import { cormorant } from "@/app/lib/fonts";
import { aboutUsExperiences } from "@/app/data/aboutUsData";
import SectionHeading from "@/app/components/ui/SectionHeading";

/**
 * "Our experience" gallery: one large featured experience beside two
 * smaller ones. Static Server Component.
 */
export default function Experiences() {
  const [featured, ...others] = aboutUsExperiences.experiences;

  return (
    <section className="overflow-hidden pt-12 lg:py-15 mb-10 transition-colors duration-500">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-10 grid gap-8 lg:mb-24 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <SectionHeading className="w-full">
              {aboutUsExperiences.heading}
              <span className="block italic text-[var(--primary)]">
                {aboutUsExperiences.highlightedHeading}
              </span>
            </SectionHeading>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          {/* Featured Experience */}
          {featured && (
            <article className="group min-w-0">
              <div className="relative h-[420px] overflow-hidden lg:h-[680px] rounded-[24px]">
                <Image
                  src={featured.image}
                  alt={featured.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/80">
                    {aboutUsExperiences.featuredLabel}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-5 sm:flex-row sm:items-start sm:justify-between">
                <h3
                  className={`${cormorant.className} text-3xl font-medium sm:text-4xl lg:text-5xl`}
                >
                  {featured.title}
                </h3>

                <p className="max-w-sm text-sm leading-7 text-[var(--foreground)]/55 sm:text-right">
                  {featured.description}
                </p>
              </div>
            </article>
          )}

          {/* Supporting Experiences */}
          <div className="flex flex-col gap-10 sm:gap-12 lg:justify-between lg:pt-20">
            {others.slice(0, 2).map((item) => (
              <article key={item.title} className="group min-w-0">
                <div className="relative h-[300px] overflow-hidden lg:h-[310px] rounded-[24px]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-[1.05]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                </div>

                <div className="pt-5">
                  <h3
                    className={`${cormorant.className} text-3xl font-medium sm:text-4xl`}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-2 max-w-md text-sm leading-7 text-[var(--foreground)]/55">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
