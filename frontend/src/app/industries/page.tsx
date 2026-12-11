import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import IndustriesShowcase from "@/components/IndustriesShowcase";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { industries } from "@/lib/enterprise";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Industries We Serve | Shreepad Infotech",
  description:
    "Domain depth across Banking & Financial Services, Healthcare, Manufacturing, Retail, Technology & SaaS, and Public Sector digital initiatives.",
};

export default function IndustriesPage() {
  return (
    <main className="inner-page">
      <SiteHeader />

      <section className="page-hero">
        <div className="section-container">
          <div className="eyebrow">
            <span className="eyebrow-line" /> INDUSTRIES WE SERVE · SECTOR CAPABILITIES
          </div>
          <h1>
            Domain depth across <span className="serif-word">essential sectors.</span>
          </h1>
          <p className="page-hero-lead">
            Every industry carries distinct regulatory, operational, and customer-experience realities. Explore how Shreepad Infotech pairs sector context with cloud, AI, and engineering discipline.
          </p>
          <div className="hero-actions">
            <Link className="button button-lime" href="/contact">
              Discuss your sector initiative <ArrowUpRight size={17} />
            </Link>
            <Link className="button button-ghost" href="/services">
              Explore all capabilities <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <IndustriesShowcase />

      <section className="section">
        <div className="section-container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> ALL SECTOR PROFILES
              </div>
              <h2>
                Complete industry <span className="serif-word">matrix.</span>
              </h2>
            </div>
            <div className="section-intro">
              <p>
                Review imperatives, focus areas, and recommended practices across every industry vertical we support.
              </p>
            </div>
          </div>

          <div className="detail-card-grid">
            {industries.map((industry, index) => {
              const recommended = services.find((item) => item.slug === industry.recommendedSlug) ?? services[0];
              return (
                <article className="detail-card sector-detail-card" key={industry.id}>
                  <span className="eyebrow">
                    <span className="eyebrow-line" /> 0{index + 1} · {industry.label.toUpperCase()}
                  </span>
                  <h3>{industry.headline}</h3>
                  <p className="sector-summary">{industry.summary}</p>
                  <ul>
                    {industry.imperatives.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={15} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="industry-focus-chips">
                    {industry.focusAreas.map((area) => (
                      <span key={area} className="focus-chip">
                        <Layers size={12} />
                        {area}
                      </span>
                    ))}
                  </div>
                  <div className="sector-card-footer">
                    <Link className="text-link" href={`/services/${recommended.slug}`}>
                      Practice: {recommended.title} <ArrowRight size={14} />
                    </Link>
                    <Link
                      className="arrow-link"
                      href={`/contact?industry=${encodeURIComponent(industry.label)}&service=${recommended.slug}`}
                    >
                      Inquire <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
