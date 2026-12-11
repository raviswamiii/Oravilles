import type { Metadata } from "next";
import { BRAND_NAME } from "@/app/lib/brand";
import SignIn from "@/app/components/SignIn";

export const metadata: Metadata = {
  title: { absolute: `Sign In | ${BRAND_NAME}` },
  description: `Sign in to your ${BRAND_NAME} account.`,
  // Account pages have nothing for search results; links still count
  robots: { index: false, follow: true },
};

export default function SignInPage() {
  return <SignIn mode="signin" />;
}
