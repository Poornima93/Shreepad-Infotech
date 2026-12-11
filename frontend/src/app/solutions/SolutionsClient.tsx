"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Compass, Layers3, Rocket, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { methodologyPillars, solutionBlueprints } from "@/lib/enterprise";

const transformationStages = [
  {
    id: "align",
    step: "STAGE 01",
    title: "Align & Audit",
    headline: "Clarify business bottlenecks, data readiness, and architectural constraints before writing code.",
    summary:
      "We partner with executive stakeholders and engineering leads to baseline existing systems, map high-impact user journeys, and define concrete operational KPIs.",
    activities: [
      "Stakeholder discovery and workflow bottleneck mapping",
      "Application, API, cloud cost, and security posture audit",
      "Build-vs-buy evaluation and phased ROI sequencing",
    ],
    outcome: "Executable transformation roadmap with clear milestones and risk controls",
    icon: Compass,
  },
  {
    id: "architect",
    step: "STAGE 02",
    title: "Architect & Prototype",
    headline: "Validate high-leverage AI, data, and platform designs through rapid, governed proof-of-concepts.",
    summary:
      "Before committing to full-scale rollout, our architects establish target domain models, Zero-Trust IAM boundaries, and working technical prototypes.",
    activities: [
      "Target system architecture and modular API contracts",
      "Design system foundations and interactive UX flows",
      "Focused 4-week proof-of-concept for AI or modernization paths",
    ],
    outcome: "De-risked technical blueprint validated against real data and user workflows",
    icon: Layers3,
  },
  {
    id: "engineer",
    step: "STAGE 03",
    title: "Engineer & Harden",
    headline: "Deliver production-grade software through autonomous, AI-augmented engineering pods.",
    summary:
      "Cross-functional product, cloud, and QA specialists ship clean, maintainable increments backed by Infrastructure as Code and automated quality gates.",
    activities: [
      "Full-stack web, mobile, microservices, and data pipeline build",
      "Automated CI/CD with SAST, dependency, and OWASP checks",
      "End-to-end Playwright/Jest regression and load validation",
    ],
    outcome: "Hardened production releases with predictable sprint velocity and clean docs",
    icon: Rocket,
  },
  {
    id: "operate",
    step: "STAGE 04",
    title: "Operate & Evolve",
    headline: "Sustain peak platform reliability while continuously unlocking new digital capabilities.",
    summary:
      "Great software compounds in day-two operations. We pair proactive telemetry and FinOps governance with dedicated enhancement sprints.",
    activities: [
      "24/7 health monitoring, alerting, and structured incident triage",
      "Cloud unit-economics tuning and continuous dependency patching",
      "Knowledge transfer and capability enablement for internal teams",
    ],
    outcome: "Sustained uptime, faster mean-time-to-resolution, and compounding business value",
    icon: ShieldCheck,
  },
];

export default function SolutionsClient() {
  const [activeStageId, setActiveStageId] = useState(transformationStages[0].id);
  const activeStage =
    transformationStages.find((stage) => stage.id === activeStageId) ?? transformationStages[0];
  const ActiveStageIcon = activeStage.icon;

  return (
    <>
      <section className="page-hero">
        <div className="section-container">
          <div className="eyebrow">
            <span className="eyebrow-line" /> SOLUTION BLUEPRINTS · ENTERPRISE ARCHITECTURE
          </div>
          <h1>
            Architectures built for <span className="serif-word">real-world scale.</span>
          </h1>
          <p className="page-hero-lead">
            Reference architectures, transformation lifecycle stages, and proven delivery principles demonstrating how our teams structure high-trust, data-driven enterprise platforms.
          </p>
          <div className="hero-actions">
            <Link className="button button-lime" href="/contact">
              Scope a custom architecture <ArrowUpRight size={17} />
            </Link>
            <Link className="button button-ghost" href="/services">
              Explore practices <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section work-section">
        <div className="section-container">
          <div className="section-heading work-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> REFERENCE BLUEPRINTS
              </div>
              <h2>
                Modular platforms designed for <span className="serif-word">measurable outcomes.</span>
              </h2>
            </div>
            <div className="section-intro">
              <p>
                Each blueprint pairs modern frontend speed, event-driven APIs, and Zero-Trust security controls tailored to regulated industries.
              </p>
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

      <section className="section industries-section" id="lifecycle">
        <div className="section-container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> TRANSFORMATION LIFECYCLE
              </div>
              <h2>
                From strategy to <span className="serif-word">production reliability.</span>
              </h2>
            </div>
            <div className="section-intro">
              <p>
                Select a stage to see how our teams structure discovery, architecture validation, hardened engineering, and ongoing operations.
              </p>
            </div>
          </div>

          <div className="industries-grid">
            <div className="industry-tabs" role="tablist" aria-label="Transformation stages">
              {transformationStages.map((stage) => {
                const selected = stage.id === activeStage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`industry-tab ${selected ? "active" : ""}`}
                    onClick={() => setActiveStageId(stage.id)}
                  >
                    <span className="industry-tab-index">{stage.step}</span>
                    <span className="industry-tab-label">{stage.title}</span>
                    <ArrowRight className="industry-tab-arrow" size={16} />
                  </button>
                );
              })}
            </div>

            <div className="industry-panel" role="tabpanel" aria-label={activeStage.title}>
              <div className="industry-panel-top">
                <div className="lifecycle-badge-row">
                  <span className="eyebrow">
                    <span className="eyebrow-line" /> {activeStage.step} · {activeStage.title.toUpperCase()}
                  </span>
                  <span className="service-icon-badge">
                    <ActiveStageIcon size={17} />
                  </span>
                </div>
                <h3>{activeStage.headline}</h3>
                <p>{activeStage.summary}</p>
              </div>

              <div className="industry-imperatives">
                <h4>Key Activities &amp; Governance</h4>
                <ul>
                  {activeStage.activities.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={16} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lifecycle-outcome-box">
                <span className="lifecycle-outcome-label">STAGE OUTCOME</span>
                <p>{activeStage.outcome}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-band">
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
    </>
  );
}
