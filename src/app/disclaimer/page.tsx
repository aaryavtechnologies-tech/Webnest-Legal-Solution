import type { Metadata } from "next";
import PolicyPageView from "@/components/PolicyPageView";
import { DISCLAIMER_POLICY } from "@/data/policies";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Official disclaimer confirming WebNest Legal Solutions is an independent private consultancy and not a government website.",
  alternates: { canonical: "/disclaimer/" },
};

export default function DisclaimerPage() {
  return <PolicyPageView policy={DISCLAIMER_POLICY} />;
}
