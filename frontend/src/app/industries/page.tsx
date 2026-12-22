import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { industries } from "@/lib/enterprise";

export const metadata: Metadata = { title: "Industries | Shreepad Infotech", description: "See how Shreepad Infotech applies engineering, AI, cloud, and security to the needs of key industries." };

const industryPhotos: Record<string, { src: string; alt: string }> = {
  bfsi: { src: "/images/stock/finance-analytics.jpg", alt: "Financial charts and reports used for banking analytics" },
  healthcare: { src: "/images/stock/healthcare-professional.jpg", alt: "Healthcare professional using a laptop in a clinic" },
  manufacturing: { src: "/images/stock/manufacturing-engineers.jpg", alt: "Engineers collaborating on equipment in a factory" },
  retail: { src: "/images/stock/retail-operations.jpg", alt: "Retail worker using a computer at a store counter" },
  hitech: { src: "/images/stock/software-engineering.jpg", alt: "Software engineering workstation with code on monitors" },
  public: { src: "/images/stock/modern-office.jpg", alt: "Modern office interior representing public sector workplaces" },
};

export default function IndustriesPage() {
  return <TopicPage eyebrow="INDUSTRIES WE SERVE" title="Domain depth across" accent="essential sectors." intro="We connect sector context with practical engineering so digital programs address the workflows, regulations, and user expectations that matter in each industry." heroImage="/images/stock/modern-office.jpg" heroImageAlt="Modern office building representing connected enterprise sectors" cards={industries.map((industry) => { const photo = industryPhotos[industry.id]; return { eyebrow: industry.label.toUpperCase(), title: industry.headline, summary: industry.summary, points: [...industry.imperatives, ...industry.focusAreas.map((area) => `Focus area: ${area}`)], image: photo.src, imageAlt: photo.alt }; })} cta="Discuss your industry" />;
}
