import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { bookingGuidePageData } from "@/app/data/bookingGuideData";

type Step = (typeof bookingGuidePageData.journey.steps)[number];

type JourneyStepProps = {
  step: Step;
  /** 0-based; shown as "01", "02"... over the image. */
  index: number;
  icon: LucideIcon;
};

const featureHeadingClass = `${cormorant.className} text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.05] tracking-tight text-[var(--foreground)]`;

/**
 * One numbered step of the booking journey: a large image beside its
 * title, description and action label. Odd steps put the text first, so
 * the layout zig-zags down the page. Static.
 */
export default function JourneyStep({ step, index, icon: Icon }: JourneyStepProps) {
  const textFirst = index % 2 === 1;

  const media = (
    <div
      className={
        textFirst
          ? "group relative order-1 h-[340px] overflow-hidden lg:order-2 lg:h-[540px] rounded-[24px]"
          : "group relative h-[340px] overflow-hidden lg:h-[540px] rounded-[24px]"
      }
    >
      <Image
        src={step.image}
        alt={step.imageAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 55vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
      <span
        className={`${cormorant.className} absolute bottom-5 left-7 text-8xl italic leading-none text-white/90 sm:bottom-8 sm:left-10 sm:text-[120px]`}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="absolute right-7 top-7 text-[9px] uppercase tracking-[0.2em] text-white/80">
        {step.imageLabel}
      </span>
    </div>
  );

  const text = (
    <div className={textFirst ? "order-2 lg:order-1 lg:pl-12" : "lg:pl-4"}>
      <h3 className={featureHeadingClass}>
        {step.title}
        <br />
        <span className="italic">{step.highlightedTitle}</span>
      </h3>
      <p className="mt-6 max-w-[400px] text-sm leading-7 text-[var(--foreground)]/55">
        {step.description}
      </p>
      <div className="mt-9 flex items-center gap-4 border-t border-[var(--border)] pt-5">
        <Icon size={17} strokeWidth={1.4} className="text-[var(--primary)]" />
        <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--foreground)]/55">
          {step.actionLabel}
        </span>
      </div>
    </div>
  );

  return (
    <div
      className={`grid items-center gap-8 lg:gap-20 ${
        textFirst
          ? "lg:grid-cols-[0.9fr_1.1fr]"
          : "lg:grid-cols-[1.1fr_0.9fr]"
      }`}
    >
      {textFirst ? (
        <>
          {text}
          {media}
        </>
      ) : (
        <>
          {media}
          {text}
        </>
      )}
    </div>
  );
}
