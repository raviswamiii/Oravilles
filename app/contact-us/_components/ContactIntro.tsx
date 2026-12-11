import { cormorant } from "@/app/lib/fonts";
import { contactUsPageData } from "@/app/data/contactUsData";

/** The contact page's <h1>. Static. */
export default function ContactIntro() {
  return (
    <section className="mx-auto max-w-[1400px] pt-10 lg:pt-15">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className="lg:col-span-8">
          <h1
            className={`${cormorant.className} font-bold lg:font-semibold text-[clamp(3rem,10vw,5.5rem)] leading-none`}
          >
            {contactUsPageData.hero.title}
            <span className="italic text-[var(--primary)]">.</span>
          </h1>
        </div>
      </div>
    </section>
  );
}
