import type { Metadata } from "next";
import PolicyPageView from "@/components/PolicyPageView";
import { REFUND_POLICY } from "@/data/policies";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Review the Refund & Cancellation Policy for WebNest Legal Solutions consultancy services.",
  alternates: { canonical: "/refund-cancellation-policy/" },
};

export default function RefundCancellationPolicyPage() {
  return <PolicyPageView policy={REFUND_POLICY} />;
}
