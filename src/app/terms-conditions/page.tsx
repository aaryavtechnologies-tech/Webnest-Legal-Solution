import type { Metadata } from "next";
import PolicyPageView from "@/components/PolicyPageView";
import { TERMS_CONDITIONS } from "@/data/policies";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing use of the WebNest Legal Solutions website and consultancy services.",
  alternates: { canonical: "/terms-conditions/" },
};

export default function TermsConditionsPage() {
  return <PolicyPageView policy={TERMS_CONDITIONS} />;
}
