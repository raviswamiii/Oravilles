import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BRAND_NAME } from "@/app/lib/brand";
import { authPageContent, type AuthMode } from "@/app/data/authData";
import AuthShowcase from "@/app/components/auth/AuthShowcase";
import AuthForm from "@/app/components/auth/AuthForm";
import CopyrightYear from "@/app/components/CopyrightYear";

/**
 * Full-screen sign-in / sign-up layout shared by /sign-in and /sign-up:
 * photo panel on the left (desktop), form panel on the right. A Server
 * Component; only the form itself (AuthForm) runs on the client.
 */
export default function SignIn({ mode }: { mode: AuthMode }) {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        <AuthShowcase mode={mode} />

        {/* RIGHT FORM SECTION */}
        <section className="relative flex min-h-[600px] items-center justify-center px-5 py-20 sm:px-8 sm:py-24 md:px-12 lg:min-h-screen lg:px-10 lg:py-16 xl:px-20">
          {/* Back to Home */}
          <div className="absolute left-5 top-5 sm:left-8 sm:top-8 lg:left-10 lg:top-9">
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 p-2 lg:px-4 lg:py-2.5 text-sm font-medium text-[var(--foreground)]/70 shadow-sm transition-all duration-300 hover:border-[var(--primary)]/40 hover:bg-[var(--surface)] hover:text-[var(--primary)]"
            >
              <ArrowLeft
                size={16}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              <span className="hidden lg:block">
                {authPageContent.backToHome}
              </span>
            </Link>
          </div>

          <div className="w-full max-w-[440px] mt-10">
            <AuthForm mode={mode} />

            {/* Footer */}
            <p className="mt-7 text-center text-[9px] tracking-wide text-[var(--foreground)]/35 sm:mt-10">
              © <CopyrightYear /> {BRAND_NAME}. {authPageContent.rightsReserved}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
