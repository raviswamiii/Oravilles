import { Cormorant_Garamond, Manrope } from "next/font/google";

/**
 * Site fonts, loaded once through next/font so they are self-hosted,
 * preloaded and never block rendering.
 *
 * - `cormorant`: display serif for headings. Use `cormorant.className`.
 * - `manrope`: body sans. Exposed as the `--font-manrope` CSS variable,
 *   which `body` in globals.css picks up.
 */
export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});
