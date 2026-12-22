import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BrainCircuit, CheckCircle2, Cloud, Code2, Lock } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { methodologyPillars } from "@/lib/enterprise";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services & Capabilities | Shreepad Infotech",
  description:
    "Explore Shreepad Infotech's six specialized enterprise practices across Digital Engineering, AI & Data, Cloud, Cybersecurity, Consulting, and Managed Operations.",
};

const technologyFoundations = [
  {
    domain: "EXPERIENCE & PLATFORMS",
    icon: Code2,
    title: "Modern Digital Core",
    description: "Fast, accessible customer portals, internal operations consoles, and modular API gateways.",
    items: ["Next.js & React", "TypeScript", "Node.js", "REST & GraphQL", "Progressive Web & Mobile"],
  },
  {
    domain: "AI & DATA INTELLIGENCE",
    icon: BrainCircuit,
    title: "Cognitive Workflows",
    description: "Enterprise knowledge retrieval, document intelligence, and decision-ready BI telemetry.",
    items: ["Governed LLM Workflows", "RAG Pipelines", "Python & SQL", "Analytics BI", "Human-in-the-Loop QA"],
  },
  {
    domain: "CLOUD & DEVSECOPS",
    icon: Cloud,
    title: "Elastic Infrastructure",
    description: "Reproducible multi-cloud environments with automated deployments and deep observability.",
    items: ["AWS / Azure / GCP", "Docker & Kubernetes", "Terraform IaC", "GitHub Actions CI/CD", "APM Telemetry"],
  },
  {
    domain: "TRUST & GOVERNANCE",
    icon: Lock,
    title: "Resilience by Design",
    description: "Least-privilege access governance, secure SDLC automation, and audit-ready engineering.",
    items: ["Zero-Trust IAM", "OWASP Hardening", "Automated SAST & SCA", "Role-Scoped Data Isolation", "SLA Governance"],
  },
];

export default function ServicesPage() {
  return (
    <main className="inner-page">
      <SiteHeader />

      <section className="page-hero">
        <div className="section-container">
          <div className="eyebrow">
            <span className="eyebrow-line" /> WHAT WE DO · ENTERPRISE CAPABILITIES
          </div>
          <h1>
            Integrated capabilities for <span className="serif-word">modern enterprises.</span>
          </h1>
          <p className="page-hero-lead">
            From digital product strategy and cognitive AI workflows to cloud modernization and 24/7 managed reliability, our six specialized practices operate as one cohesive delivery engine.
          </p>
          <div className="hero-actions">
            <Link className="button button-lime" href="/contact">
              Request capability briefing <ArrowUpRight size={17} />
            </Link>
            <Link className="button button-ghost" href="/solutions">
              View solution blueprints <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="section-container">
          <div className="service-grid">
            {services.map(({ slug, number, category, icon: Icon, image, title, text, tags, deliverables }) => (
              <Link className="service-card" href={`/services/${slug}`} key={slug}>
                <div className="service-visual">
                  <Image src={image} alt="" width={640} height={300} />
                  <div className="service-card-top">
                    <span>
                      {number} · {category}
                    </span>
                    <span className="service-icon-badge">
                      <Icon size={17} strokeWidth={1.7} />
                    </span>
                  </div>
                </div>
                <div className="service-card-body">
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <ul className="service-mini-list">
                    {deliverables.slice(0, 2).map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={14} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="service-tags">
                    {tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <span className="card-cta">
                  Explore full practice <ArrowUpRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="section-container">
          <div className="approach-top">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line" /> TECHNOLOGY &amp; SECURITY STANDARDS
              </span>
              <h2>
                Modern engineering <span className="serif-word">foundations.</span>
              </h2>
            </div>
            <p className="approach-summary">
              We build on proven, non-proprietary cloud, data, and full-stack ecosystems—ensuring your platforms stay fast, maintainable, and audit-ready as your business grows.
            </p>
          </div>

          <div className="foundations-grid">
            {technologyFoundations.map(({ domain, icon: Icon, title, description, items }) => (
              <article className="foundation-card" key={domain}>
                <div className="foundation-head">
                  <span className="foundation-icon">
                    <Icon size={18} />
                  </span>
                  <span className="foundation-domain">{domain}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="foundation-tags">
                  {items.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-container">
          <div className="approach-top">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line" /> DELIVERY GOVERNANCE
              </span>
              <h2>
                Built for clarity. <span className="serif-word">Engineered for impact.</span>
              </h2>
            </div>
            <p className="approach-summary">
              Every engagement combines senior architectural oversight with agile engineering execution—keeping security, velocity, and business outcomes aligned.
            </p>
          </div>

          <div className="methodology-grid">
            {methodologyPillars.map((pillar) => (
              <article className="methodology-card" key={pillar.number}>
                <span className="methodology-num">{pillar.number}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
