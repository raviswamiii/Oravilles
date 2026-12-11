import type { Metadata } from "next";
import { BRAND_NAME } from "../components/brand";
import SignIn from "@/app/SignIn";

export const metadata: Metadata = {
  title: { absolute: `Sign In | ${BRAND_NAME}` },
  description: `Sign in to your ${BRAND_NAME} account.`,
};

export default function SignInPage() {
  return <SignIn mode="signin" />;
}
