import type { Metadata } from "next";
import { BRAND_NAME } from "../components/brand";
import SignIn from "@/app/SignIn";

export const metadata: Metadata = {
  title: { absolute: `Sign Up | ${BRAND_NAME}` },
  description: `Create your ${BRAND_NAME} account to save stays and book faster.`,
};

export default function SignUpPage() {
  return <SignIn mode="signup" />;
}
