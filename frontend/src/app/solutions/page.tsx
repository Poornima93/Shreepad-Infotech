import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import SolutionsClient from "./SolutionsClient";

export const metadata: Metadata = {
  title: "Solution Blueprints & Delivery | Shreepad Infotech",
  description:
    "Explore illustrative enterprise solution architectures, our four-stage transformation lifecycle, and Shreepad Infotech's engineering delivery methodology.",
};

export default function SolutionsPage() {
  return (
    <main className="inner-page">
      <SiteHeader />
      <SolutionsClient />
      <SiteFooter />
    </main>
  );
}
