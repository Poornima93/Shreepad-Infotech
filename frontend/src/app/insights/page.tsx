import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { insights } from "@/lib/enterprise";

export const metadata: Metadata = { title: "Insights | Shreepad Infotech", description: "Practical perspectives on enterprise AI, cloud modernization, and cybersecurity." };

const insightPhotos = [
  { src: "/images/stock/finance-analytics.jpg", alt: "Analytics charts illustrating measurable enterprise data insights" },
  { src: "/images/stock/cloud-data-center.jpg", alt: "Cloud server infrastructure for modernization" },
  { src: "/images/stock/cybersecurity-engineer.jpg", alt: "Engineer working with code across several monitors" },
];

export default function InsightsPage() {
  return <TopicPage eyebrow="PERSPECTIVES & THOUGHT LEADERSHIP" title="Insights shaping" accent="digital leadership." intro="Practical considerations for technology leaders planning AI adoption, modernization, and security improvements. Each perspective offers concrete starting points for discussion." heroImage="/images/stock/team-collaboration.jpg" heroImageAlt="Colleagues discussing technology ideas in an office" cards={insights.map((article, index) => { const photo = insightPhotos[index]; return { eyebrow: `${article.tag} · ${article.readTime}`, title: article.title, summary: article.excerpt, points: article.takeaways, image: photo.src, imageAlt: photo.alt }; })} cta="Discuss an initiative" />;
}
