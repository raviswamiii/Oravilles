import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { ArrowUpRight } from "lucide-react";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="flex min-h-[70svh] items-center justify-center py-16">
      <section className="w-full max-w-xl text-center">
        <p
          aria-hidden="true"
          className={`${cormorant.className} text-[34vw] font-medium leading-[0.85] tracking-tight sm:text-[180px] lg:text-[220px]`}
        >
          404<span className="text-[var(--primary)]">.</span>
        </p>

        <h1
          className={`${cormorant.className} mt-10 text-2xl leading-tight sm:text-3xl`}
        >
          This page could not be found
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-[var(--muted)]">
          The page you are looking for may have been moved or no longer exists.
          Let us take you somewhere more comfortable.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-full bg-[var(--foreground)] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--background)] transition-opacity hover:opacity-80"
          >
            Back to home
            <ArrowUpRight size={15} />
          </Link>

          <Link
            href="/rooms"
            className="inline-flex items-center gap-3 rounded-full border border-[var(--foreground)] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--foreground)] transition-colors hover:bg-[var(--foreground)] hover:text-[var(--background)]"
          >
            Explore rooms
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
