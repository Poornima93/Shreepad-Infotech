"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { useState } from "react";
import { industries } from "@/lib/enterprise";
import { services } from "@/lib/services";

export default function IndustriesShowcase() {
  const [activeId, setActiveId] = useState(industries[0].id);
  const activeIndustry = industries.find((item) => item.id === activeId) ?? industries[0];
  const recommendedService = services.find((item) => item.slug === activeIndustry.recommendedSlug) ?? services[0];

  return (
    <section className="section industries-section" id="industries">
      <div className="section-container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> INDUSTRIES WE SERVE
            </div>
            <h2>
              Domain depth across <span className="serif-word">essential sectors.</span>
            </h2>
          </div>
          <div className="section-intro">
            <p>
              Select an industry to see how we pair domain context with cloud, AI, and engineering discipline.
            </p>
            <Link className="arrow-link" href="/contact">
              Discuss your sector <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="industries-grid">
          <div className="industry-tabs" role="tablist" aria-label="Industries">
            {industries.map((item, idx) => {
              const selected = item.id === activeIndustry.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`industry-tab ${selected ? "active" : ""}`}
                  onClick={() => setActiveId(item.id)}
                >
                  <span className="industry-tab-index">0{idx + 1}</span>
                  <span className="industry-tab-label">{item.label}</span>
                  <ArrowRight className="industry-tab-arrow" size={16} />
                </button>
              );
            })}
          </div>

          <div className="industry-panel" role="tabpanel" aria-label={activeIndustry.label}>
            <div className="industry-panel-top">
              <span className="eyebrow">
                <span className="eyebrow-line" /> SECTOR SPOTLIGHT · {activeIndustry.label.toUpperCase()}
              </span>
              <h3>{activeIndustry.headline}</h3>
              <p>{activeIndustry.summary}</p>
            </div>

            <div className="industry-imperatives">
              <h4>Key Business Imperatives</h4>
              <ul>
                {activeIndustry.imperatives.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={16} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="industry-focus-row">
              <div className="industry-focus-chips">
                {activeIndustry.focusAreas.map((area) => (
                  <span key={area} className="focus-chip">
                    <Layers size={13} />
                    {area}
                  </span>
                ))}
              </div>
              <div className="industry-panel-actions">
                <Link className="button button-lime" href={`/contact?industry=${encodeURIComponent(activeIndustry.label)}&service=${recommendedService.slug}`}>
                  Explore {activeIndustry.label.split("&")[0].trim()} solutions <ArrowUpRight size={16} />
                </Link>
                <Link className="text-link" href={`/services/${recommendedService.slug}`}>
                  Related: {recommendedService.title} <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
