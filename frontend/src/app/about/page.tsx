import type { Metadata } from "next";
import TopicPage from "@/components/TopicPage";
import { methodologyPillars } from "@/lib/enterprise";

export const metadata: Metadata = { title: "About | Shreepad Infotech", description: "Learn about Shreepad Infotech's engineering partnership and delivery approach." };

const principlePhotos = [
  { src: "/images/stock/team-collaboration.jpg", alt: "Colleagues working together in an office" },
  { src: "/images/stock/software-engineering.jpg", alt: "Developer workstation for engineering and architecture" },
  { src: "/images/stock/cybersecurity-engineer.jpg", alt: "Engineer reviewing code and security across monitors" },
  { src: "/images/stock/modern-office.jpg", alt: "Modern office environment for long-term collaboration" },
];

export default function AboutPage() {
  const cards = [
    { eyebrow: "WHO WE ARE", title: "A technology partner for ambitious teams", summary: "Shreepad Infotech is a technology consulting and engineering partner helping businesses modernize with confidence. We bring strategic thinking, full-stack craftsmanship, and enterprise security discipline from discovery through operations.", points: ["Based in Lucknow, India, with a global delivery outlook", "Senior engineering and architecture involvement", "Accountability across the full delivery lifecycle"], image: "/images/stock/team-collaboration.jpg", imageAlt: "Colleagues collaborating in a modern workplace" },
    ...methodologyPillars.map((pillar, index) => { const photo = principlePhotos[index]; return { eyebrow: `DELIVERY PRINCIPLE ${pillar.number}`, title: pillar.title, summary: pillar.description, points: ["Clear ownership and transparent communication", "Work tied to agreed business outcomes"], image: photo.src, imageAlt: photo.alt }; }),
    { eyebrow: "OUR VALUES", title: "Trust, craft, and pragmatic innovation", summary: "We choose technology to address real needs and build systems that teams can understand, operate, and improve.", points: ["Partner-first accountability", "Pragmatic AI and cloud choices grounded in operational value", "Clean documentation and maintainable engineering"], image: "/images/stock/team-collaboration.jpg", imageAlt: "Professionals sharing ideas at work" },
  ];
  return <TopicPage eyebrow="ABOUT SHREEPAD INFOTECH" title="Technology that empowers" accent="ambition." intro="We help organizations turn complex priorities into clear roadmaps and resilient digital platforms. Our teams connect advisory, engineering, security, and ongoing operations so change can last." heroImage="/images/stock/team-collaboration.jpg" heroImageAlt="Colleagues working together in a modern office" cards={cards} cta="Connect with our team" />;
}
