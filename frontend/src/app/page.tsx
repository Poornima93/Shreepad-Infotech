"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Globe2,
  Layers3,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useCallback, useState } from "react";
import AiGuideModal from "@/components/AiGuideModal";
import CareerApplicationModal from "@/components/CareerApplicationModal";
import IndustriesShowcase from "@/components/IndustriesShowcase";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import {
  companyContact,
  insights,
  methodologyPillars,
  solutionBlueprints,
} from "@/lib/enterprise";
import { services } from "@/lib/services";

const capabilityRibbon = [
  { label: "DIGITAL ENGINEERING", icon: Code2 },
  { label: "AI & COGNITIVE DATA", icon: Cpu },
  { label: "CLOUD & DEVOPS", icon: Cloud },
  { label: "CYBERSECURITY", icon: ShieldCheck },
  { label: "ENTERPRISE CONSULTING", icon: BriefcaseBusiness },
  { label: "MANAGED OPERATIONS", icon: Activity },
];

const careerTracks = [
  "Full-Stack & Platform Engineers",
  "Cloud & DevSecOps Architects",
  "AI, Data & Analytics Specialists",
  "Product Designers & QA Leads",
];

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatPrompt, setChatPrompt] = useState("");
  const [careerModalOpen, setCareerModalOpen] = useState(false);

  const closeCareerModal = useCallback(() => setCareerModalOpen(false), []);

  function openGuideWithPrompt(promptText = "") {
    setChatPrompt(promptText);
    setChatOpen(true);
  }

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        <span>ENTERPRISE TECHNOLOGY &amp; AI TRANSFORMATION PARTNER</span>
        <a href="#insights">
          Launch AI Solution Guide <ArrowRight size={13} />
        </a>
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
              <a className="button button-ghost" href="#services">
                Explore capabilities <ArrowDown size={16} />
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
            <span>ADVISORY · DIGITAL ENGINEERING · CLOUD · CYBERSECURITY</span>
          </div>
        </div>
      </section>

      {/* CAPABILITY RIBBON */}
      <section className="trust-bar" aria-label="Core enterprise capabilities">
        <div className="trust-bar-inner">
          <span className="trust-bar-label">CORE PRACTICES</span>
          <div className="trust-bar-items">
            {capabilityRibbon.map(({ label, icon: Icon }) => (
              <div key={label} className="trust-item">
                <Icon size={17} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="intro-overview" aria-labelledby="intro-overview-title">
        <div className="section-container">
          <div className="eyebrow"><span className="eyebrow-line" /> WHAT WE INTRODUCE</div>
          <h2 id="intro-overview-title">A clear starting point for <span className="serif-word">your next move.</span></h2>
          <p className="intro-overview-copy">We bring business goals and technology together through practical expertise, sector understanding, and accountable delivery.</p>
          <div className="intro-overview-grid">
            {[
              { number: "01", title: "Digital & product engineering", text: "Build useful web, mobile, and API experiences designed to grow.", href: "/services" },
              { number: "02", title: "AI & data intelligence", text: "Turn trusted data into responsible automation and clearer decisions.", href: "/services" },
              { number: "03", title: "Cloud, security & reliability", text: "Modernize platforms with secure foundations and dependable operations.", href: "/services" },
              { number: "04", title: "Industry-focused solutions", text: "Address real workflows across finance, healthcare, manufacturing, retail, and more.", href: "/industries" },
              { number: "05", title: "Strategy through delivery", text: "Move from discovery and architecture to launch and ongoing improvement.", href: "/about" },
              { number: "06", title: "A partner for what is next", text: "Start with a focused conversation about your goals, constraints, and roadmap.", href: "/contact" },
            ].map((point) => (
              <Link className="intro-overview-card" href={point.href} key={point.number}>
                <span>{point.number}</span><h3>{point.title}</h3><p>{point.text}</p><ArrowUpRight size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PORTFOLIO */}
      <section className="section services-section" id="services">
        <div className="section-container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> WHAT WE DO
              </div>
              <h2>
                Integrated capabilities for <span className="serif-word">modern enterprises.</span>
              </h2>
            </div>
            <div className="section-intro">
              <p>
                From website and mobile development to cloud modernization and IT support, our nine specialized capabilities work as one cohesive delivery engine.
              </p>
              <Link className="arrow-link" href="/contact">
                Request capability briefing <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="service-grid">
            {services.map(({ slug, number, category, icon: Icon, image, title, text, tags }) => (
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
                  <div className="service-tags">
                    {tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <span className="card-cta">
                  Explore practice <ArrowUpRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE INDUSTRIES SHOWCASE (TCS / INFOSYS / COGNIZANT PATTERN) */}
      <IndustriesShowcase />

      {/* ENTERPRISE METHODOLOGY BAND */}
      <section className="stats-band" id="approach">
        <div className="section-container">
          <div className="approach-top">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line" /> HOW WE DELIVER
              </span>
              <h2>
                Built for clarity. <span className="serif-word">Engineered for impact.</span>
              </h2>
            </div>
            <p className="approach-summary">
              We combine senior architectural oversight with agile engineering execution—ensuring every engagement stays aligned to security, speed, and measurable business outcomes.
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

      {/* SOLUTION ARCHITECTURES / WORK */}
      <section className="section work-section" id="work">
        <div className="section-container">
          <div className="section-heading work-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> SOLUTION BLUEPRINTS
              </div>
              <h2>
                Architectures built for <span className="serif-word">real-world scale.</span>
              </h2>
            </div>
            <div className="section-intro">
              <p>
                Illustrative reference architectures demonstrating how our teams structure high-trust, data-driven enterprise platforms.
              </p>
              <Link className="arrow-link" href="/contact">
                Scope a custom architecture <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="work-grid">
            {solutionBlueprints.map((item) => (
              <article className={`work-card ${item.accent}`} key={item.title}>
                <div className="work-art">
                  <div className="work-rings" />
                  <div className="work-monogram">{item.monogram}</div>
                  <span className="work-client">{item.sector.toUpperCase()}</span>
                  <span className="work-art-mark" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <div className="work-details">
                  <div className="work-type">{item.badge}</div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="work-arch-tags">
                    {item.architecture.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="work-outcome">
                    <CheckCircle2 size={15} />
                    <span>{item.outcomeLabel}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INSIGHTS & AI SOLUTION GUIDE */}
      <section className="ai-section" id="insights">
        <div className="section-container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> PERSPECTIVES &amp; THOUGHT LEADERSHIP
              </div>
              <h2>
                Insights shaping <span className="serif-word">digital leadership.</span>
              </h2>
            </div>
            <div className="section-intro">
              <p>
                Explore our executive viewpoints or query the Shreepad AI Solution Guide for tailored starting recommendations.
              </p>
            </div>
          </div>

          <div className="insights-grid">
            {insights.map((article) => (
              <article className="insight-card" key={article.id}>
                <div className="insight-meta">
                  <span>{article.tag}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <ul className="insight-takeaways">
                  {article.takeaways.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="insight-action"
                  onClick={() => openGuideWithPrompt(article.promptSuggestion)}
                >
                  Ask AI Guide about this <ArrowUpRight size={15} />
                </button>
              </article>
            ))}
          </div>

          <div className="ai-banner">
            <div className="ai-orbital" aria-hidden="true">
              <div className="ai-ring" />
              <div className="ai-ring ring-two" />
              <div className="ai-core">
                <Bot size={32} strokeWidth={1.4} />
              </div>
              <span className="ai-spark spark-one">
                <Sparkles size={14} />
              </span>
              <span className="ai-spark spark-two">
                <Asterisk size={15} />
              </span>
            </div>
            <div className="ai-copy">
              <div className="eyebrow">
                <span className="eyebrow-line" /> INTERACTIVE DISCOVERY ASSISTANT
              </div>
              <h2>
                Evaluating a new initiative? <span className="serif-word">Start right here.</span>
              </h2>
              <p>
                Describe your goal—from cloud migration and AI automation to product engineering—and receive structured next steps from our interactive solution guide.
              </p>
              <div className="ai-banner-actions">
                <button className="button button-lime" type="button" onClick={() => openGuideWithPrompt("")}>
                  Launch AI Solution Guide <MessageCircle size={16} />
                </button>
                <span className="ai-note">
                  <span className="caption-pulse" /> INSTANT ARCHITECTURE DIRECTION
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <div className="section-container about-grid">
          <div className="about-label">
            <div className="eyebrow">
              <span className="eyebrow-line" /> ABOUT SHREEPAD INFOTECH
            </div>
            <span className="about-index">LUCKNOW · INDIA · GLOBAL DELIVERY</span>
          </div>

          <div className="about-copy">
            <h2>
              Technology should empower ambition. <span className="serif-word">Never complicate it.</span>
            </h2>
            <p>
              Shreepad Infotech is a technology consulting and engineering partner dedicated to helping businesses modernize with confidence. We unite strategic thinking, clean full-stack craftsmanship, and enterprise security discipline—staying accountable from discovery through long-term operations.
            </p>
            <div className="about-values">
              <div>
                <strong>Partner-First Accountability</strong>
                <span>Direct access to senior engineers and solution architects.</span>
              </div>
              <div>
                <strong>Pragmatic Innovation</strong>
                <span>AI and cloud choices grounded in real operational ROI.</span>
              </div>
            </div>
            <Link className="arrow-link" href="/contact">
              Connect with our leadership team <ArrowRight size={15} />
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

      {/* CAREERS SECTION */}
      <section className="careers-section" id="careers">
        <div className="section-container careers-inner">
          <div className="careers-copy">
            <span className="eyebrow">
              <span className="eyebrow-line" /> CAREERS AT SHREEPAD INFOTECH
            </span>
            <h2>
              Build meaningful systems alongside <span className="serif-word">curious minds.</span>
            </h2>
            <p>
              We look for engineers, architects, designers, and problem-solvers who care deeply about code quality, user clarity, and client trust.
            </p>
            <div className="career-tracks">
              {careerTracks.map((track) => (
                <span key={track}>{track}</span>
              ))}
            </div>
          </div>
          <div className="careers-cta-wrap">
            <button className="button button-career" type="button" onClick={() => setCareerModalOpen(true)}>
              Submit your profile <ArrowUpRight size={16} />
            </button>
            <span className="careers-note">PDF, DOC, or DOCX resume · Direct review by our hiring team</span>
          </div>
        </div>
      </section>

      {/* CONTACT BAND */}
      <section className="contact-section" id="contact">
        <div className="section-container contact-container">
          <div className="contact-kicker">
            <span className="caption-pulse" /> READY FOR WHAT’S NEXT
          </div>
          <h2>
            Let’s build your <span className="serif-word">next advantage.</span>
          </h2>
          <p>
            Share your challenge or roadmap goals. Our team will schedule a focused discovery conversation.
          </p>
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

      <AiGuideModal open={chatOpen} initialPrompt={chatPrompt} onClose={() => setChatOpen(false)} />
      <a className="floating-contact" href="/contact" aria-label="Contact Shreepad Infotech">
        <MessageCircle size={19} />
      </a>
      <CareerApplicationModal open={careerModalOpen} onClose={closeCareerModal} />
    </main>
  );
}
