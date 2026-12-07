import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Layers, Sparkles } from "lucide-react";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { services } from "@/lib/services";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return { title: "Service not found | Shreepad Infotech" };

  return {
    title: `${service.title} | Shreepad Infotech`,
    description: service.intro,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const Icon = service.icon;
  const otherServices = services.filter((item) => item.slug !== service.slug).slice(0, 3);
  const titleWords = service.title.split(" ");
  const leadingTitle = titleWords.slice(0, -1).join(" ");
  const trailingWord = titleWords.slice(-1)[0];

  return (
    <main className="inner-page">
      <SiteHeader />
      <section className="service-detail-page">
        <div className="section-container">
          <Link className="back-link" href="/#services">
            <ArrowRight size={14} /> Back to all capabilities
          </Link>

          <div className="service-detail-hero">
            <div className="service-detail-copy">
              <span className="eyebrow">
                <span className="eyebrow-line" /> PRACTICE {service.number} · {service.category}
              </span>
              <span className="detail-icon">
                <Icon size={22} />
              </span>
              <h1>
                {leadingTitle ? `${leadingTitle} ` : ""}
                <span className="serif-word">{trailingWord}</span>
              </h1>
              <p className="detail-intro">{service.intro}</p>
              <p className="detail-description">{service.details}</p>

              <div className="detail-stack-list">
                {service.stack.map((tech) => (
                  <span key={tech}>
                    <Layers size={13} /> {tech}
                  </span>
                ))}
              </div>

              <Link className="button button-lime" href={`/contact?service=${service.slug}`}>
                Schedule a capability briefing <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="service-detail-art">
              <Image src={service.image} alt="" width={640} height={300} priority />
              <span>{service.title.toUpperCase()} · SHREEPAD INFOTECH</span>
            </div>
          </div>

          <div className="service-detail-columns">
            <div className="detail-card">
              <span className="eyebrow">
                <span className="eyebrow-line" /> KEY DELIVERABLES
              </span>
              <h2>
                How we execute <span className="serif-word">end to end.</span>
              </h2>
              <ul>
                {service.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-card">
              <span className="eyebrow">
                <span className="eyebrow-line" /> BUSINESS OUTCOMES
              </span>
              <h2>
                Value designed to <span className="serif-word">compound.</span>
              </h2>
              <ul>
                {service.outcomes.map((outcome) => (
                  <li key={outcome}>
                    <Sparkles size={16} />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="related-services">
            <div className="related-header">
              <h3>Explore adjacent capabilities</h3>
              <Link className="arrow-link" href="/#services">
                View all six practices <ArrowRight size={15} />
              </Link>
            </div>
            <div className="related-grid">
              {otherServices.map((item) => (
                <Link key={item.slug} href={`/services/${item.slug}`} className="related-card">
                  <span>{item.number} · {item.category}</span>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
