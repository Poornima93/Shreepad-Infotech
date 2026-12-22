"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Globe2,
  Layers3,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { companyContact } from "@/lib/enterprise";

const enterpriseEthos = [
  { label: "ARCHITECTURE-FIRST", icon: Compass },
  { label: "GOVERNED AI", icon: Cpu },
  { label: "CLOUD RESILIENCE", icon: Cloud },
  { label: "ZERO-TRUST SECURITY", icon: ShieldCheck },
  { label: "FULL-STACK CRAFT", icon: Code2 },
  { label: "DAY-TWO RELIABILITY", icon: Workflow },
];

const executiveDifferentiators = [
  {
    number: "01",
    title: "Senior-Led Engineering Accountability",
    summary:
      "Every initiative is guided directly by principal architects and senior engineers from discovery through production—eliminating handoff friction and diluted ownership.",
    highlight: "Direct architect engagement",
  },
  {
    number: "02",
    title: "Practical, Governed AI Adoption",
    summary:
      "We embed retrieval-augmented assistants, workflow automation, and decision analytics behind strict permission boundaries and human-in-the-loop verification.",
    highlight: "Audit-ready guardrails",
  },
  {
    number: "03",
    title: "Phased Modernization Without Disruption",
    summary:
      "We evolve legacy core systems safely using strangler-pattern APIs, containerized cloud workloads, and automated regression suites—avoiding risky big-bang rewrites.",
    highlight: "Zero-downtime evolution",
  },
  {
    number: "04",
    title: "Security & Quality Built Into Delivery",
    summary:
      "Zero-Trust identity posture, dependency scanning, automated end-to-end testing, and observability telemetry are baked directly into CI/CD pipelines from day one.",
    highlight: "Compliance by design",
  },
];

const partnerCommitments = [
  "Transparent sprint cadence and milestone-backed delivery",
  "Clean, maintainable codebases and architecture documentation",
  "Vendor-neutral cloud and AI technology recommendations",
  "Structured post-launch reliability and knowledge transfer",
];

export default function Home() {
  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        <span>ENTERPRISE TECHNOLOGY &amp; AI TRANSFORMATION PARTNER · USE MENU ABOVE TO EXPLORE FULL CAPABILITIES</span>
      </div>

      <SiteHeader />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" /> DIGITAL ENGINEERING · AI · CLOUD MODERNIZATION
            </div>
            <h1>
              Engineering intelligence.
              <br />
              Accelerating <span className="serif-word">what’s next.</span>
            </h1>
            <p className="hero-description">
              Shreepad Infotech partners with ambitious organizations to modernize mission-critical systems, operationalize practical AI, and build resilient digital experiences engineered for measurable scale.
            </p>
            <div className="hero-actions">
              <Link className="button button-lime" href="/contact">
                Start a transformation <ArrowUpRight size={17} />
              </Link>
              <a className="button button-ghost" href="#why-shreepad">
                Why Shreepad Infotech <ArrowDown size={16} />
              </a>
            </div>
            <div className="hero-pillars">
              <div className="hero-pillar">
                <strong>AI-First Core</strong>
                <span>Governed automation &amp; data platforms</span>
              </div>
              <div className="hero-pillar">
                <strong>Cloud-Native Scale</strong>
                <span>Resilient DevOps &amp; modernization</span>
              </div>
              <div className="hero-pillar">
                <strong>Zero-Trust Security</strong>
                <span>Compliance &amp; resilience by design</span>
              </div>
            </div>
          </div>

          <div className="hero-art" role="img" aria-label="Enterprise intelligence architecture and neural core">
            <div className="art-glow" />
            <svg className="neural-web" viewBox="0 0 440 360" fill="none" aria-hidden="true">
              <path
                className="neural-path path-one"
                d="M37 178 98 104l77 36 42-82 72 69 102-33M48 274l74-66 78 30 55-71 85 48 53-78M98 104l24 104 53-68 25 98 42-91 98-18M37 178l85 30 78 60 55-71 82-64 54 62"
              />
              <path
                className="neural-path path-two"
                d="m98 104 109 116 10-162 25 165 47-96 85 85M37 178l85 30 53-68 97 82 32-112 65 112"
              />
              <circle className="web-node web-node-one" cx="98" cy="104" r="4" />
              <circle className="web-node web-node-two" cx="207" cy="220" r="5" />
              <circle className="web-node web-node-three" cx="289" cy="127" r="4" />
              <circle className="web-node web-node-four" cx="389" cy="94" r="3" />
              <circle className="web-node web-node-five" cx="122" cy="208" r="3" />
              <circle className="web-node web-node-six" cx="345" cy="175" r="4" />
              <circle className="web-node web-node-seven" cx="255" cy="291" r="3" />
            </svg>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="planet">
              <span className="planet-inner" />
              <span className="planet-glint" />
              <BrainCircuit className="planet-brain" size={38} strokeWidth={1.4} />
              <span className="planet-label">SIT CORE</span>
            </div>
            <div className="orbit-node node-top">
              <Sparkles size={16} />
            </div>
            <div className="orbit-node node-right">
              <Layers3 size={17} />
            </div>
            <div className="orbit-node node-left">
              <Globe2 size={16} />
            </div>
            <div className="ai-chip chip-insight">
              <Sparkles size={14} />
              <span>AI / ENTERPRISE DATA</span>
            </div>
            <div className="ai-chip chip-flow">
              <span className="caption-pulse" />
              <span>ARCHITECT · BUILD · SCALE</span>
            </div>
            <div className="art-caption">
              <span className="caption-pulse" /> ADAPTIVE ENTERPRISE ARCHITECTURE <span>01 — 06</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-bottom-inner">
            <span>SHREEPAD INFOTECH</span>
            <span className="bottom-rule" />
            <span>LUCKNOW · INDIA · GLOBAL ENTERPRISE DELIVERY</span>
          </div>
        </div>
      </section>

      {/* ENGINEERING ETHOS RIBBON */}
      <section className="trust-bar" aria-label="Enterprise engineering principles">
        <div className="trust-bar-inner">
          <span className="trust-bar-label">ENGINEERING ETHOS</span>
          <div className="trust-bar-items">
            {enterpriseEthos.map(({ label, icon: Icon }) => (
              <div key={label} className="trust-item">
                <Icon size={17} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY SHREEPAD INFOTECH */}
      <section className="section why-section" id="why-shreepad">
        <div className="section-container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> WHY SHREEPAD INFOTECH
              </div>
              <h2>
                Built for enterprises that demand <span className="serif-word">clarity and speed.</span>
              </h2>
            </div>
            <div className="section-intro">
              <p>
                We unite senior architectural judgment, clean full-stack craftsmanship, and enterprise security discipline—helping leaders turn ambitious technology roadmaps into dependable production systems.
              </p>
              <Link className="arrow-link" href="/contact">
                Schedule an executive briefing <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="why-grid">
            {executiveDifferentiators.map((item) => (
              <article className="why-card" key={item.number}>
                <div className="why-card-head">
                  <span className="methodology-num">{item.number}</span>
                  <span className="why-pill">{item.highlight}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>

          <div className="commitment-strip">
            <span className="commitment-label">OUR DELIVERY COMMITMENT</span>
            <ul className="commitment-list">
              {partnerCommitments.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={15} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* EXECUTIVE CTA BAND */}
      <section className="contact-section">
        <div className="section-container contact-container">
          <div className="contact-kicker">
            <span className="caption-pulse" /> READY FOR WHAT’S NEXT
          </div>
          <h2>
            Let’s build your <span className="serif-word">next advantage.</span>
          </h2>
          <p>
            Share your business objectives or modernization timeline. Our senior architects will schedule a focused discovery conversation.
          </p>
          <div className="contact-cta-row">
            <Link className="button button-lime" href="/contact">
              Start a conversation <ArrowUpRight size={17} />
            </Link>
            <a className="button button-ghost" href={companyContact.whatsappHref} target="_blank" rel="noreferrer">
              <MessageSquare size={16} /> WhatsApp our advisory desk
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />

      <a className="floating-contact" href="/contact" aria-label="Contact Shreepad Infotech">
        <MessageCircle size={19} />
      </a>
    </main>
  );
}
