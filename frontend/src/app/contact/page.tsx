import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { companyContact } from "@/lib/enterprise";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Contact Us | Shreepad Infotech",
  description: "Connect with Shreepad Infotech to discuss digital engineering, AI, cloud modernization, or cybersecurity initiatives.",
};

type ContactPageProps = {
  searchParams: Promise<{ service?: string; industry?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service: serviceSlug, industry: initialIndustry = "" } = await searchParams;
  const initialService = services.find((service) => service.slug === serviceSlug)?.title || "";

  return (
    <main className="inner-page">
      <SiteHeader />
      <section className="contact-page">
        <div className="contact-page-intro">
          <span className="eyebrow">
            <span className="eyebrow-line" /> PARTNER WITH SHREEPAD INFOTECH
          </span>
          <h1>
            Let’s shape your <span className="serif-word">next initiative.</span>
          </h1>
          <p>
            Share your business goals, technical environment, or timeline. Our solution architects will connect with you to map a clear path forward.
          </p>

          <div className="contact-page-details">
            <a href={companyContact.phoneHref}>
              <Phone size={18} />
              <span>
                <strong>Telephone</strong>
                <span>{companyContact.phoneDisplay}</span>
              </span>
            </a>
            <a href={`mailto:${companyContact.email}`}>
              <Mail size={18} />
              <span>
                <strong>Email</strong>
                <span>{companyContact.email}</span>
              </span>
            </a>
            <a href={companyContact.whatsappHref} target="_blank" rel="noreferrer">
              <MessageSquare size={18} />
              <span>
                <strong>WhatsApp</strong>
                <span>{companyContact.whatsappDisplay}</span>
              </span>
              <ArrowUpRight size={14} />
            </a>
            <a href={companyContact.mapsHref} target="_blank" rel="noreferrer">
              <MapPin size={18} />
              <span>
                <strong>Lucknow Office</strong>
                <span>{companyContact.addressLine1}, {companyContact.addressLine2}</span>
              </span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <ContactForm initialService={initialService} initialIndustry={initialIndustry} />
      </section>
      <SiteFooter />
    </main>
  );
}
