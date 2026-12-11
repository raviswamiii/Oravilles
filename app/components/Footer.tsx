import Link from "next/link";
import Image from "next/image";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { SiX } from "react-icons/si";
import DecorativeLeaf from "@/public/FooterImage/image.webp";
import Logo from "@/app/components/Logo";
import CopyrightYear from "@/app/components/CopyrightYear";
import { BRAND_NAME } from "@/app/lib/brand";
import {
  footerContent,
  footerLegalLink,
  footerQuickLinks,
  footerSocialLinks,
  footerSupportLinks,
  type NavLink,
  type SocialLink,
} from "@/app/data/navigationData";

/**
 * Site-wide footer: brand, quick/support link columns, social links and
 * the copyright line. Holds no state; only the year is a client island.
 */

const socialIcons: Record<
  SocialLink["platform"],
  { Icon: IconType; className: string }
> = {
  facebook: { Icon: FaFacebookF, className: "h-4 w-4" },
  instagram: { Icon: FaInstagram, className: "h-4 w-4" },
  x: { Icon: SiX, className: "h-3.5 w-3.5" },
};

const columnHeadingClass =
  "mb-5 text-xs font-semibold tracking-wide text-[#f4eee3]";

function FooterLinkColumn({
  heading,
  links,
}: {
  heading: string;
  links: NavLink[];
}) {
  return (
    <div className="flex flex-col items-start">
      <h2 className={columnHeadingClass}>{heading}</h2>

      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.name}>
            <Link
              href={link.href}
              className="text-[11px] text-[#c5c0b5] transition-colors duration-300 hover:text-[#d7bd91] sm:text-xs"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-[var(--background)] pb-8 transition-colors duration-500 lg:pt-10">
      {/* Main Footer Container */}
      <div className="relative overflow-hidden rounded-4xl border border-[#b5a58b]/70 bg-[#191a16] text-[#f4eee3] shadow-[0_10px_35px_rgba(0,0,0,0.12)]">
        {/* Decorative Leaf Image (below the fold, so it loads lazily) */}
        <div className="pointer-events-none absolute right-0 bottom-0 z-0 h-[300px] w-[225px] sm:h-[370px] sm:w-[278px] lg:h-[400px] lg:w-[300px]">
          <Image
            src={DecorativeLeaf}
            alt=""
            fill
            sizes="(max-width: 640px) 225px, (max-width: 1024px) 278px, 300px"
            className="object-contain object-right-bottom opacity-90"
          />
        </div>

        {/* Footer Content */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-[8vw] xl:gap-[14vw] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          {/* Brand */}
          <div className="flex flex-col items-start w-full max-w-[200px]">
            <Logo variant="footer" />

            <p className="mt-2 text-[11px] leading-6 tracking-wide text-[#c5c0b5] sm:text-xs">
              {footerContent.tagline}
            </p>
          </div>

          <div className="relative w-full z-10 flex flex-wrap justify-between gap-x-8 gap-y-10">
            <FooterLinkColumn
              heading={footerContent.quickLinksHeading}
              links={footerQuickLinks}
            />

            <FooterLinkColumn
              heading={footerContent.supportHeading}
              links={footerSupportLinks}
            />

            {/* Social Links */}
            <div className="relative z-20 flex flex-col items-start">
              <h2 className={columnHeadingClass}>
                {footerContent.socialHeading}
              </h2>

              <div className="flex items-center gap-2">
                {footerSocialLinks.map((link) => {
                  const { Icon, className } = socialIcons[link.platform];

                  return (
                    <a
                      key={link.platform}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.name}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c9c0af]/50 bg-[#191a16] text-[#eee8dc] transition-all duration-300 hover:border-[#d7bd91] hover:bg-[#d7bd91] hover:text-[#191a16]"
                    >
                      <Icon className={className} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Divider */}
        <div className="relative z-10 mx-6 h-px bg-[#b5a58b]/25 sm:mx-10 lg:mx-14" />

        {/* Copyright */}
        <div className="relative z-10 flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
          <p className="text-[9px] tracking-wide text-[#aaa69c] sm:text-[10px]">
            © <CopyrightYear /> {BRAND_NAME}. {footerContent.rightsReserved}
          </p>

          <div className="text-[9px] text-[#aaa69c] sm:text-[10px]">
            <Link
              href={footerLegalLink.href}
              className="rounded-full bg-[#191a16]/90 px-3 py-1 transition-colors hover:text-[#d7bd91]"
            >
              {footerLegalLink.name}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
