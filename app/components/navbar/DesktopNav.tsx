import Link from "next/link";
import { primaryNavLinks } from "@/app/data/navigationData";
import {
  getAriaCurrent,
  isActiveLink,
} from "@/app/components/navbar/navLinkState";

/**
 * The header's inline links to the main pages (lg and up), with an
 * underline marking the current section. Stateless.
 */
export default function DesktopNav({ pathname }: { pathname: string }) {
  return (
    <nav className="hidden lg:flex items-center gap-[3vw] font-medium text-sm text-[var(--foreground)]">
      {primaryNavLinks.map((item) => {
        const isActive = isActiveLink(pathname, item.href);

        return (
          <Link
            key={item.name}
            href={item.href}
            aria-current={getAriaCurrent(pathname, item.href)}
            className={`flex flex-col items-center gap-1 transition-colors duration-300 hover:text-[var(--primary)] ${
              isActive ? "text-[var(--primary)]" : ""
            }`}
          >
            {item.name}

            <span
              className={`h-[2px] w-1/2 rounded-md bg-[var(--primary)] transition-all duration-300 ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            />
          </Link>
        );
      })}
    </nav>
  );
}
