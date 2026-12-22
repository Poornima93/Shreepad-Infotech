"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown } from "lucide-react";
import { useState } from "react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import styles from "./TopicPage.module.css";

export type TopicCard = {
  eyebrow: string;
  title: string;
  summary: string;
  points: string[];
  image: string;
  imageAlt: string;
};

export default function TopicPage({
  eyebrow,
  title,
  accent,
  intro,
  cards,
  heroImage,
  heroImageAlt,
  cta = "Talk with our team",
}: {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  cards: TopicCard[];
  heroImage: string;
  heroImageAlt: string;
  cta?: string;
}) {
  const [expandedCards, setExpandedCards] = useState<string[]>([]);
  return (
    <main className="inner-page">
      <SiteHeader />
      <section className="topic-page section-container">
        <div className={styles.hero}>
          <div className={`topic-intro ${styles.intro}`}>
            <span className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</span>
            <h1>{title} <span className="serif-word">{accent}</span></h1>
            <p>{intro}</p>
          </div>
          <div className={styles.visual}>
            <Image src={heroImage} alt={heroImageAlt} width={900} height={620} priority />
            <span className={styles.glow} aria-hidden="true" />
          </div>
        </div>
        <div className="topic-grid">
          {cards.map((card) => (
            <article className={`topic-card ${expandedCards.includes(card.title) ? "topic-card-expanded" : ""}`} key={card.title}>
              <Image className={styles.cardImage} src={card.image} alt={card.imageAlt} width={640} height={300} />
              <span className="topic-card-eyebrow">{card.eyebrow}</span>
              <h2>{card.title}</h2>
              <p>{card.summary}</p>
              <ul>{card.points.slice(0, expandedCards.includes(card.title) ? card.points.length : 3).map((point) => <li key={point}><CheckCircle2 size={16} /><span>{point}</span></li>)}</ul>
              {card.points.length > 3 && <button type="button" className="topic-read-more" aria-expanded={expandedCards.includes(card.title)} onClick={() => setExpandedCards((current) => current.includes(card.title) ? current.filter((title) => title !== card.title) : [...current, card.title])}>{expandedCards.includes(card.title) ? "Show less" : "Read more"}<ChevronDown size={15} /></button>}
            </article>
          ))}
        </div>
        <div className="topic-cta">
          <div><span className="eyebrow"><span className="eyebrow-line" /> NEXT STEP</span><h2>Ready to explore this <span className="serif-word">with us?</span></h2></div>
          <Link className="button button-lime" href="/contact">{cta} <ArrowUpRight size={16} /></Link>
        </div>
        <Link className="back-link" href="/"> <ArrowRight size={14} /> Back to homepage</Link>
      </section>
      <SiteFooter />
    </main>
  );
}
