import Link from "next/link";
import { authPageContent } from "@/app/data/authData";

type AuthFormOptionsProps = {
  isSignUp: boolean;
  acceptedTerms: boolean;
  onAcceptedTermsChange: (accepted: boolean) => void;
  rememberMe: boolean;
  onRememberMeChange: (remember: boolean) => void;
};

const legalLinkClass =
  "font-medium text-[var(--primary)] underline underline-offset-2";

/**
 * The row under the password fields: the terms checkbox when signing up,
 * or "Remember me" + "Forgot password?" when signing in. Controlled by
 * the parent form; holds no state.
 */
export default function AuthFormOptions({
  isSignUp,
  acceptedTerms,
  onAcceptedTermsChange,
  rememberMe,
  onRememberMeChange,
}: AuthFormOptionsProps) {
  const { terms } = authPageContent;

  if (isSignUp) {
    return (
      <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-[var(--foreground)]/60">
        <input
          type="checkbox"
          checked={acceptedTerms}
          onChange={(event) => onAcceptedTermsChange(event.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 accent-[var(--primary)]"
        />
        <span>
          {terms.prefix}{" "}
          <Link
            href="/terms-and-conditions"
            target="_blank"
            rel="noopener noreferrer"
            className={legalLinkClass}
          >
            {terms.termsLink}
          </Link>{" "}
          {terms.joiner}{" "}
          <Link
            href="/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            className={legalLinkClass}
          >
            {terms.privacyLink}
          </Link>
          .
        </span>
      </label>
    );
  }

  return (
    <div className="flex items-center justify-between gap-3">
      <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--foreground)]/60">
        <input
          type="checkbox"
          checked={rememberMe}
          onChange={(event) => onRememberMeChange(event.target.checked)}
          className="h-4 w-4 accent-[var(--primary)]"
        />
        {authPageContent.rememberMe}
      </label>

      {/* No email service yet, so our team resets passwords on request */}
      <Link
        href="/contact-us"
        className="text-xs font-medium text-[var(--primary)] underline-offset-2 hover:underline"
      >
        {authPageContent.forgotLink}
      </Link>
    </div>
  );
}
