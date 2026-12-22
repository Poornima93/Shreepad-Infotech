"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { useState } from "react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { companyContact } from "@/lib/enterprise";

const policies: Record<string, { title: string; intro: string; sections: { title: string; body: string }[] }> = {
  "terms-and-conditions": {
    title: "Terms & Conditions",
    intro: "These terms describe the general basis on which you may use the Shreepad Infotech website and contact us about our services.",
    sections: [
      { title: "Website use", body: "You may use this website for lawful business and informational purposes. Please do not attempt to disrupt the site, access systems without permission, or use its content in a misleading way." },
      { title: "Service engagements", body: "Website descriptions are general information. The scope, fees, delivery dates, acceptance criteria, and responsibilities for any work are set out in a separate proposal or written agreement accepted by both parties." },
      { title: "Intellectual property", body: "Website text, graphics, and branding belong to Shreepad Infotech or their respective owners. Project deliverables and any associated rights are governed by the applicable client agreement." },
      { title: "Third-party services and links", body: "Links to third-party websites are provided for convenience. Those services operate under their own terms and privacy practices." },
      { title: "Contact", body: "Questions about these terms can be sent to our team using the contact details on this website. We may update these terms when our website or business practices change." },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    intro: "We use information shared with us to respond to enquiries, assess project needs, and provide agreed services.",
    sections: [
      { title: "Information we receive", body: "When you contact us or submit a form, we may receive details such as your name, business contact information, organisation, message, and any information you choose to include." },
      { title: "How we use information", body: "We use enquiry details to respond, prepare for discussions, provide proposals, and manage client work. We may also use technical information needed to operate and protect the website." },
      { title: "Sharing and service providers", body: "We do not offer personal information for sale. We may share relevant information with trusted providers who help us operate our website or deliver requested services, and where disclosure is required by law." },
      { title: "Security and retention", body: "We use reasonable safeguards and keep information only as long as needed for the purpose collected, service delivery, and applicable record-keeping requirements." },
      { title: "Your choices and contact", body: "You may contact us to ask about information you have shared or request a correction. We will review requests and respond in line with applicable requirements. Contact us at the email address shown in the footer." },
    ],
  },
  "refund-policy": {
    title: "Refund Policy",
    intro: "Fees and payment milestones for consulting and technology work are agreed in writing before an engagement begins.",
    sections: [
      { title: "Project and consulting fees", body: "Because professional services are scoped to each client, refunds and cancellations are handled according to the signed proposal, statement of work, or service agreement. Work already completed and approved expenses may be payable." },
      { title: "Cancellation requests", body: "Please send a cancellation or change request in writing to your Shreepad Infotech contact. We will confirm the effective date, work completed to date, and any outstanding amounts under the applicable agreement." },
      { title: "Payment concerns", body: "If you believe a payment was made in error or have a concern about an invoice, contact us promptly with the invoice reference so we can review it." },
      { title: "Approved refunds", body: "Where a refund is due under an applicable agreement, we will confirm the amount and process it through the original payment method where possible. Processing times may depend on the payment provider." },
      { title: "Contact", body: "For billing or refund questions, contact us at " + companyContact.email + ". The written agreement for your engagement takes precedence for project-specific payment terms." },
    ],
  },
  "integrated-policy": {
    title: "Integrated Policy",
    intro: "Shreepad Infotech aims to deliver dependable technology services through quality, security, responsible conduct, and continual improvement.",
    sections: [
      { title: "Quality and client focus", body: "We work to understand client requirements, agree clear outcomes, deliver with care, and use feedback and lessons learned to improve our services." },
      { title: "Information security and privacy", body: "We seek to protect client, company, and personal information through appropriate access controls, secure engineering practices, and responsible handling throughout delivery." },
      { title: "People and responsible conduct", body: "We promote a respectful, inclusive working environment, professional conduct, and the skills needed to deliver reliable outcomes." },
      { title: "Risk and improvement", body: "We identify relevant delivery and operational risks, meet applicable obligations, and review our working practices so that controls remain useful and proportionate." },
      { title: "Shared responsibility", body: "Team members are expected to follow relevant procedures and raise concerns. Leaders support these commitments and review opportunities to strengthen our integrated way of working." },
    ],
  },
};

const faqs = [
  { question: "What services does Shreepad Infotech provide?", answer: "We provide digital and product engineering, AI and data intelligence, cloud infrastructure, cybersecurity, enterprise consulting, managed operations, website development, mobile app development, and IT support." },
  { question: "How do I start a project discussion?", answer: "Use the contact form or the contact details in the footer. Share your goals, current challenges, and preferred timing, and our team will follow up to arrange a focused conversation." },
  { question: "Do you work with businesses in different industries?", answer: "Yes. Our work spans areas such as banking and financial services, healthcare, manufacturing, retail, technology, and public services. The approach is shaped around each organisation’s needs." },
  { question: "Can you support an existing platform after launch?", answer: "Yes. Our quality engineering and managed operations capabilities can support monitoring, testing, maintenance, performance improvements, and planned enhancements." },
  { question: "How are project costs and timelines decided?", answer: "We first discuss the goals and scope, then provide a written proposal with the planned work, milestones, assumptions, and commercial terms for review." },
  { question: "How is my enquiry information handled?", answer: "We use information you share to respond to your enquiry and support any agreed work. See the Privacy Policy for more detail." },
];

export default function PolicyPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const routeParams = useParams<{ slug: string }>();
  const slug = routeParams.slug;
  const policy = policies[slug];

  return (
    <main className="inner-page">
      <SiteHeader />
      <section className="policy-page section-container">
        <div className="eyebrow"><span className="eyebrow-line" /> POLICIES &amp; HELP</div>
        <h1>{slug === "faqs" ? "Frequently Asked Questions" : policy?.title ?? "Policies & help"}</h1>
        <p className="policy-intro">{slug === "faqs" ? "Quick answers about our services, project discussions, and working together." : policy?.intro ?? "This page could not be found."}</p>
        {slug === "faqs" ? <div className="faq-list">{faqs.map((faq, index) => <section className="faq-item" key={faq.question}><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{faq.question}</span><ChevronDown size={18} /></button>{openFaq === index && <p>{faq.answer}</p>}</section>)}</div> : <div className="policy-sections">{policy?.sections.map((section) => <section className="policy-section" key={section.title}><h2>{section.title}</h2><p>{section.body}</p></section>)}</div>}
        <Link className="back-link" href="/"><ArrowLeft size={14} /> Back to homepage</Link>
      </section>
      <SiteFooter />
    </main>
  );
}
