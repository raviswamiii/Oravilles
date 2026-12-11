import type { HTMLAttributes, ReactNode } from "react";
import { cormorant } from "@/app/lib/fonts";

type SectionHeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** Heading level. Section titles are h2 unless the outline needs otherwise. */
  as?: "h1" | "h2" | "h3";
  children: ReactNode;
};

const BASE_CLASS = `${cormorant.className} text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[var(--foreground)]`;
const DEFAULT_LEADING = "leading-[1.05]";

/**
 * The serif section title used across every page, so the size scale and
 * colour stay identical everywhere. Extra classes (width, margins, a
 * custom `leading-*`) go through `className`.
 */
export default function SectionHeading({
  as: Tag = "h2",
  className = "",
  children,
  ...rest
}: SectionHeadingProps) {
  // Only add the default line height when the caller has not set one,
  // so two `leading-*` utilities never fight each other
  const leading = className.includes("leading-") ? "" : DEFAULT_LEADING;

  return (
    <Tag
      className={`${BASE_CLASS} ${leading} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}
