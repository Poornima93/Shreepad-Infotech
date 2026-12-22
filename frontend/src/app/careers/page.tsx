import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import CareersClient from "./CareersClient";

export const metadata: Metadata = {
  title: "Careers | Shreepad Infotech",
  description:
    "Join Shreepad Infotech across Full-Stack Engineering, Cloud & DevSecOps, AI & Data, and Product Design & QA tracks.",
};

export default function CareersPage() {
  return (
    <main className="inner-page">
      <SiteHeader />
      <CareersClient />
      <SiteFooter />
    </main>
  );
}
