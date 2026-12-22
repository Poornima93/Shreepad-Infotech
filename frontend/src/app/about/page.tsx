import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Asterisk, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { companyContact, companyValues, methodologyPillars } from "@/lib/enterprise";

export const metadata: Metadata = {
  title: "About Shreepad Infotech | Enterprise Technology Partner",
  description:
    "Learn about Shreepad Infotech—our mission, engineering values, delivery governance, and Lucknow headquarters serving global enterprises.",
};

export default function AboutPage() {
  return (
    <main className="inner-page">
      <SiteHeader />

      <section className="page-hero">
        <div className="section-container">
          <div className="eyebrow">
            <span className="eyebrow-line" /> ABOUT SHREEPAD INFOTECH · LUCKNOW · GLOBAL DELIVERY
          </div>
          <h1>
            Technology should empower ambition. <span className="serif-word">Never complicate it.</span>
          </h1>
          <p className="page-hero-lead">
            Shreepad Infotech is a technology consulting and engineering partner dedicated to helping businesses modernize with confidence—uniting strategic thinking, full-stack craftsmanship, and enterprise security discipline.
          </p>
          <div className="hero-actions">
            <Link className="button button-lime" href="/contact">
              Connect with our leadership team <ArrowUpRight size={17} />
            </Link>
            <Link className="button button-ghost" href="/careers">
              Explore careers <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="section-container about-grid">
          <div className="about-label">
            <div className="eyebrow">
              <span className="eyebrow-line" /> WHO WE ARE
            </div>
            <span className="about-index">LUCKNOW · INDIA · GLOBAL DELIVERY</span>
          </div>

          <div className="about-copy">
            <h2>
              Accountable from discovery through <span className="serif-word">long-term operations.</span>
            </h2>
            <p>
              We work closely with technology leaders, founders, and enterprise operations teams to turn complex transformation goals into dependable digital systems. Rather than handing off disconnected decks, our senior architects and engineers stay embedded across architecture, build, security hardening, and day-two reliability.
            </p>
            <div className="about-values">
              {companyValues.map((value) => (
                <div key={value.title}>
                  <strong>{value.title}</strong>
                  <span>{value.description}</span>
                </div>
              ))}
            </div>
            <Link className="arrow-link" href="/services">
              Explore our six specialized practices <ArrowRight size={15} />
            </Link>
          </div>

          <div className="about-stamp" aria-hidden="true">
            <Asterisk size={28} />
            <span>
              TRUST &amp;
              <br />
              CRAFT
            </span>
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="section-container">
          <div className="approach-top">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line" /> OPERATING MODEL
              </span>
              <h2>
                How we partner with <span className="serif-word">your teams.</span>
              </h2>
            </div>
            <p className="approach-summary">
              Structured governance, transparent sprint cadence, and measurable engineering quality built into every engagement.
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

      <section className="contact-section">
        <div className="section-container contact-container">
          <div className="contact-kicker">
            <span className="caption-pulse" /> HEADQUARTERS &amp; DIRECT CONNECT
          </div>
          <h2>
            Visit or connect with <span className="serif-word">Shreepad Infotech.</span>
          </h2>
          <p>Reach our Lucknow headquarters or connect with our enterprise advisory desk directly.</p>
          <div className="contact-cta-row">
            <Link className="button button-lime" href="/contact">
              Start a conversation <ArrowUpRight size={17} />
            </Link>
            <a className="button button-ghost" href={companyContact.whatsappHref} target="_blank" rel="noreferrer">
              <MessageSquare size={16} /> WhatsApp us
            </a>
          </div>

          <div className="contact-details">
            <a className="contact-detail" href={companyContact.mapsHref} target="_blank" rel="noreferrer">
              <MapPin size={18} />
              <span>
                <strong>Headquarters</strong>
                <span>
                  {companyContact.addressLine1},
                  <br />
                  {companyContact.addressLine2}
                </span>
              </span>
              <ArrowUpRight className="contact-detail-arrow" size={14} />
            </a>
            <a className="contact-detail" href={companyContact.phoneHref}>
              <Phone size={18} />
              <span>
                <strong>Telephone</strong>
                <span>{companyContact.phoneDisplay}</span>
              </span>
            </a>
            <a className="contact-detail" href={`mailto:${companyContact.email}`}>
              <Mail size={18} />
              <span>
                <strong>Enterprise Inquiries</strong>
                <span>{companyContact.email}</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
