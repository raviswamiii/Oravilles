import React from "react";
import Link from "next/link";
import { cormorant } from "@/app/lib/fonts";
import { BRAND_NAME } from "@/app/lib/brand";

type LogoProps = {
  name?: string;
  /** "footer" uses the light-on-dark colours and a larger size. */
  variant?: "default" | "footer";
};

/** The ✦ brand wordmark, linking home. Stateless. */
const Logo = ({ name = BRAND_NAME, variant = "default" }: LogoProps) => {
  const brandName = name.trim() || BRAND_NAME;
  const isFooter = variant === "footer";

  return (
    <Link
      href="/"
      aria-label={brandName}
      className="group inline-flex items-center"
    >
      <div
        className={`flex items-center gap-[2px] ${
          isFooter ? "text-[#f5eee2]" : "text-[var(--foreground)]"
        }`}
      >
        <span className="relative top-[1px] lg:top-[2px] text-md leading-none text-[var(--primary)]">
          ✦
        </span>

        <span
          className={`${cormorant.className} ${
            isFooter
              ? "text-4xl font-medium tracking-wide sm:text-[38px] group-hover:text-[#c8b18b]"
              : "text-2xl font-normal tracking-[-0.8px] md:text-3xl"
          } relative -top-[3px] block leading-[0.8] whitespace-nowrap transition-colors duration-300`}
        >
          {brandName}
        </span>
      </div>
    </Link>
  );
};

export default Logo;
