import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { policyLinks } from "@/lib/policies";
import styles from "./PolicyPage.module.css";

export default function PolicyPage({
  title, intro, slug, children,
}: {
  title: string;
  intro: string;
  slug: string;
  children: React.ReactNode;
}) {
  return (
    <main className="inner-page">
      <SiteHeader />
      <section className="page-hero">
        <div className="section-container">
          <div className="eyebrow"><span className="eyebrow-line" /> SHREEPAD INFOTECH · INFORMATION</div>
          <h1>{title}</h1>
          <p className="page-hero-lead">{intro}</p>
        </div>
      </section>
      <div className={`section-container ${styles.content}`}>
        <nav className={styles.navigation} aria-label="Information pages">
          <span className="eyebrow"><span className="eyebrow-line" /> EXPLORE</span>
          {policyLinks.map((item) => (
            <Link key={item.slug} href={`/${item.slug}`} aria-current={item.slug === slug ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.sections}>
          {children}
          <div className={styles.contact}>
            <h2>Have a question?</h2>
            <Link className="button button-lime" href="/contact">Contact our team <ArrowUpRight size={16} /></Link>
          </div>
          <Link className="back-link" href="/"><ArrowRight size={14} /> Back to homepage</Link>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
