import type { Metadata } from "next";
import PolicyPageView from "@/components/PolicyPageView";
import { PRIVACY_POLICY } from "@/data/policies";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Privacy Policy of WebNest Legal Solutions detailing how client information is collected, protected, and used for legal and compliance consultancy.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPolicyPage() {
  return <PolicyPageView policy={PRIVACY_POLICY} />;
}
