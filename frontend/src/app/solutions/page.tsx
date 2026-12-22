import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { solutionBlueprints } from "@/lib/enterprise";

export const metadata: Metadata = { title: "Solutions | Shreepad Infotech", description: "Explore illustrative enterprise solution architectures from Shreepad Infotech." };

const solutionPhotos = [
  { src: "/images/stock/finance-analytics.jpg", alt: "Financial report charts and calculations for digital banking" },
  { src: "/images/stock/healthcare-professional.jpg", alt: "Doctor using a laptop for connected clinical workflows" },
  { src: "/images/stock/manufacturing-engineers.jpg", alt: "Factory engineers coordinating connected operations" },
];

export default function SolutionsPage() {
  return <TopicPage eyebrow="SOLUTION BLUEPRINTS" title="Architectures built for" accent="real-world scale." intro="These illustrative blueprints show how we bring applications, data, security, and operations together around meaningful enterprise needs. Each engagement is shaped to its context." heroImage="/images/stock/cloud-data-center.jpg" heroImageAlt="Data center infrastructure supporting scalable enterprise solutions" cards={solutionBlueprints.map((solution, index) => { const photo = solutionPhotos[index]; return { eyebrow: `${solution.badge} · ${solution.sector.toUpperCase()}`, title: solution.title, summary: solution.summary, points: [...solution.architecture.map((part) => `Architecture component: ${part}`), solution.outcomeLabel], image: photo.src, imageAlt: photo.alt }; })} cta="Scope a custom architecture" />;
}
