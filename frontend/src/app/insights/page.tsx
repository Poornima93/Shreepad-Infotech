import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import InsightsClient from "./InsightsClient";

export const metadata: Metadata = {
  title: "Insights & AI Solution Guide | Shreepad Infotech",
  description:
    "Explore Shreepad Infotech's perspectives on enterprise AI, cloud modernization, and cybersecurity, or consult our interactive AI Solution Guide.",
};

export default function InsightsPage() {
  return (
    <main className="inner-page">
      <SiteHeader />
      <InsightsClient />
      <SiteFooter />
    </main>
  );
}
