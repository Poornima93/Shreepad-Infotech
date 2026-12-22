"use client";

import Link from "next/link";
import { ArrowUpRight, Asterisk, Bot, MessageCircle, Sparkles } from "lucide-react";
import { useState } from "react";
import AiGuideModal from "@/components/AiGuideModal";
import { insights } from "@/lib/enterprise";

export default function InsightsClient() {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatPrompt, setChatPrompt] = useState("");

  function openGuideWithPrompt(promptText = "") {
    setChatPrompt(promptText);
    setChatOpen(true);
  }

  return (
    <>
      <section className="page-hero">
        <div className="section-container">
          <div className="eyebrow">
            <span className="eyebrow-line" /> PERSPECTIVES &amp; THOUGHT LEADERSHIP
          </div>
          <h1>
            Insights shaping <span className="serif-word">digital leadership.</span>
          </h1>
          <p className="page-hero-lead">
            Executive viewpoints on governed enterprise AI, phased cloud modernization, and security-by-design—paired with our interactive AI Solution Guide.
          </p>
          <div className="hero-actions">
            <button className="button button-lime" type="button" onClick={() => openGuideWithPrompt("")}>
              Launch AI Solution Guide <MessageCircle size={16} />
            </button>
            <Link className="button button-ghost" href="/contact">
              Speak with an architect <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="ai-section">
        <div className="section-container">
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

      <AiGuideModal open={chatOpen} initialPrompt={chatPrompt} onClose={() => setChatOpen(false)} />
    </>
  );
}
