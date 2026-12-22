import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { services } from "@/lib/services";

export const metadata: Metadata = { title: "Services | Shreepad Infotech", description: "Explore Shreepad Infotech's website and mobile app development, IT support, engineering, AI, cloud, cybersecurity, consulting, and managed operations services." };

const servicePhotos: Record<string, { src: string; alt: string }> = {
  "digital-engineering": { src: "/images/stock/software-engineering.jpg", alt: "Software engineer working at a multi-monitor development desk" },
  "ai-data": { src: "/images/stock/finance-analytics.jpg", alt: "Business analytics charts and reports on a desk" },
  "cloud-infrastructure": { src: "/images/stock/cloud-data-center.jpg", alt: "Rows of servers inside a data center" },
  cybersecurity: { src: "/images/stock/cybersecurity-engineer.jpg", alt: "Engineer monitoring code across multiple screens" },
  "enterprise-consulting": { src: "/images/stock/team-collaboration.jpg", alt: "Colleagues working together at a laptop in an office" },
  "managed-operations": { src: "/images/stock/it-helpdesk.jpg", alt: "IT support colleagues working at helpdesk computers" },
  "website-development": { src: "/images/stock/website-development.jpg", alt: "Web developer building a website on a laptop" },
  "mobile-app-development": { src: "/images/stock/mobile-app-development.jpg", alt: "Professional using a smartphone and laptop at work" },
  "it-support-helpdesk": { src: "/images/stock/it-helpdesk.jpg", alt: "IT helpdesk colleagues assisting people at computer workstations" },
};

export default function ServicesPage() {
  return <TopicPage eyebrow="OUR CAPABILITIES" title="Integrated technology services" accent="built for outcomes." intro="From strategy and product development through launch and long-term operations, our nine capabilities help solve complex business and technology challenges." heroImage="/images/stock/team-collaboration.jpg" heroImageAlt="Technology colleagues collaborating in a modern office" cards={services.map((service) => { const photo = servicePhotos[service.slug]; return { eyebrow: `PRACTICE ${service.number} · ${service.category}`, title: service.title, summary: service.intro + " " + service.details, points: [...service.deliverables, ...service.outcomes], image: photo.src, imageAlt: photo.alt }; })} cta="Request a capability briefing" />;
}
