"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useCallback, useState } from "react";
import CareerApplicationModal from "@/components/CareerApplicationModal";
import { careerTracks, companyValues } from "@/lib/enterprise";

const hiringHighlights = [
  "Direct technical conversations with senior architects—no unnecessary hoops",
  "Ownership over end-to-end architecture, code quality, and production reliability",
  "Exposure across AI workflows, cloud-native systems, and enterprise platforms",
];

export default function CareersClient() {
  const [careerModalOpen, setCareerModalOpen] = useState(false);
  const closeCareerModal = useCallback(() => setCareerModalOpen(false), []);

  return (
    <>
      <section className="page-hero">
        <div className="section-container">
          <div className="eyebrow">
            <span className="eyebrow-line" /> CAREERS AT SHREEPAD INFOTECH
          </div>
          <h1>
            Build meaningful systems alongside <span className="serif-word">curious minds.</span>
          </h1>
          <p className="page-hero-lead">
            We look for engineers, architects, designers, and problem-solvers who care deeply about code quality, user clarity, and long-term client trust.
          </p>
          <div className="hero-actions">
            <button className="button button-lime" type="button" onClick={() => setCareerModalOpen(true)}>
              Submit your profile <ArrowUpRight size={17} />
            </button>
            <Link className="button button-ghost" href="/about">
              Learn about our culture <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> TALENT TRACKS
              </div>
              <h2>
                Practice areas we <span className="serif-word">hire into.</span>
              </h2>
            </div>
            <div className="section-intro">
              <p>
                Submit your resume (PDF, DOC, or DOCX) for direct review by our engineering and hiring leadership.
              </p>
            </div>
          </div>

          <div className="detail-card-grid two-col">
            {careerTracks.map((track) => (
              <article className="detail-card" key={track.title}>
                <span className="eyebrow">
                  <span className="eyebrow-line" /> ENGINEERING &amp; DELIVERY TRACK
                </span>
                <h3>{track.title}</h3>
                <p className="sector-summary">{track.focus}</p>
                <button className="insight-action" type="button" onClick={() => setCareerModalOpen(true)}>
                  Apply for this track <ArrowUpRight size={15} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="careers-section">
        <div className="section-container careers-inner">
          <div className="careers-copy">
            <span className="eyebrow">
              <span className="eyebrow-line" /> WHY SHREEPAD INFOTECH
            </span>
            <h2>
              Craftsmanship, ownership, and <span className="serif-word">real impact.</span>
            </h2>
            <p>
              Our teams work directly on mission-critical platforms without layers of bureaucracy.
            </p>
            <ul className="career-highlight-list">
              {hiringHighlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="career-tracks">
              {companyValues.map((val) => (
                <span key={val.title}>{val.title}</span>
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

      <CareerApplicationModal open={careerModalOpen} onClose={closeCareerModal} />
    </>
  );
}
