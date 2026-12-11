import type { Metadata } from "next";
import "./globals.css";
import { Suspense } from "react";
import LayoutContent from "@/app/components/LayoutContent";
import { SITE_URL } from "@/app/lib/site";
import { BRAND_NAME } from "@/app/lib/brand";
import { manrope } from "@/app/lib/fonts";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  THEMES,
} from "@/app/data/themesData";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: BRAND_NAME,
    template: `%s | ${BRAND_NAME}`,
  },

  description: `Discover exceptional stays and hospitality experiences with ${BRAND_NAME}.`,

  applicationName: BRAND_NAME,

  robots: {
    index: true,
    follow: true,
  },
};

// Applies the saved colour theme before first paint so there is no flash
// of the default theme. Built from static constants only (no user input).
const themeBootScript = `(function () {
  var fallback = ${JSON.stringify(DEFAULT_THEME)};
  var valid = ${JSON.stringify(THEMES.map((theme) => theme.id))};
  try {
    var saved = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    document.documentElement.dataset.theme =
      valid.indexOf(saved) !== -1 ? saved : fallback;
  } catch (error) {
    document.documentElement.dataset.theme = fallback;
  }
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={manrope.variable}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>

      <body>
        <Suspense fallback={null}>
          <LayoutContent>{children}</LayoutContent>
        </Suspense>
      </body>
    </html>
  );
}
