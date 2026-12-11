import type { Metadata } from "next";
import { BRAND_NAME } from "@/app/lib/brand";
import SignIn from "@/app/components/SignIn";

export const metadata: Metadata = {
  title: { absolute: `Sign Up | ${BRAND_NAME}` },
  description: `Create your ${BRAND_NAME} account to save stays and book faster.`,
  // Account pages have nothing for search results; links still count
  robots: { index: false, follow: true },
};

export default function SignUpPage() {
  return <SignIn mode="signup" />;
}
