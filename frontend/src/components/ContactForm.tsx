"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import { companyContact, industries } from "@/lib/enterprise";
import { services } from "@/lib/services";

type ContactFormProps = {
  initialService?: string;
  initialIndustry?: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function ContactForm({ initialService = "", initialIndustry = "" }: ContactFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "fallback"; message: string; mailtoHref?: string } | null>(null);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      company: String(formData.get("company") || "").trim(),
      service: String(formData.get("service") || "").trim(),
      industry: String(formData.get("industry") || "").trim(),
      details: String(formData.get("details") || "").trim(),
    };

    const subject = encodeURIComponent(`Enterprise Enquiry: ${payload.service}`);
    const body = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\nCompany: ${payload.company || "Not provided"}\nIndustry: ${payload.industry || "Not specified"}\nService: ${payload.service}\n\nProject details:\n${payload.details}`,
    );
    const mailtoHref = `mailto:${companyContact.email}?subject=${subject}&body=${body}`;

    setSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Backend unavailable");
      form.reset();
      setStatus({
        type: "success",
        message: "Thank you. Your inquiry has been recorded and our solution team will reach out shortly.",
        mailtoHref,
      });
    } catch {
      setStatus({
        type: "fallback",
        message: "Our direct portal is offline in this environment. Opening your email client with the pre-filled inquiry.",
        mailtoHref,
      });
      window.location.href = mailtoHref;
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submitEnquiry}>
      <div className="form-heading">
        <span className="form-eyebrow">
          <span className="caption-pulse" /> ENTERPRISE INQUIRY
        </span>
        <h2>
          Start a <span className="serif-word">conversation.</span>
        </h2>
        <p>Share your business objectives and our senior architects will respond with recommended next steps.</p>
      </div>

      <div className="form-grid">
        <label>
          <span>Full name *</span>
          <input name="name" autoComplete="name" placeholder="e.g. Aarav Sharma" required maxLength={100} />
        </label>
        <label>
          <span>Work email *</span>
          <input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} />
        </label>
        <label>
          <span>Organization</span>
          <input name="company" autoComplete="organization" placeholder="Company or institution name" maxLength={120} />
        </label>
        <label>
          <span>Industry sector</span>
          <select name="industry" defaultValue={initialIndustry}>
            <option value="">Select an industry (optional)</option>
            {industries.map((item) => (
              <option value={item.label} key={item.id}>
                {item.label}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </label>
        <label className="form-full">
          <span>Capability of interest *</span>
          <select name="service" defaultValue={initialService} required>
            <option value="" disabled>
              Select a service capability
            </option>
            {services.map((service) => (
              <option value={service.title} key={service.slug}>
                {service.title}
              </option>
            ))}
            <option value="General Advisory">Not sure yet — looking for architecture advisory</option>
          </select>
        </label>
        <label className="form-full">
          <span>Project goals &amp; timeline *</span>
          <textarea
            name="details"
            rows={5}
            placeholder="Tell us about your current systems, objectives, or timeline."
            required
            maxLength={3000}
          />
        </label>
      </div>

      <div className="form-submit-row">
        <button className="button button-lime" type="submit" disabled={submitting}>
          {submitting ? "Submitting inquiry..." : "Submit inquiry"} <ArrowUpRight size={16} />
        </button>
        <span>
          <Mail size={15} /> Direct email also available at {companyContact.email}
        </span>
      </div>

      {status && (
        <div className={`form-status ${status.type}`} role="status">
          <CheckCircle2 size={16} />
          <div>
            <p>{status.message}</p>
            {status.mailtoHref && (
              <a className="inline-mailto" href={status.mailtoHref}>
                Open pre-addressed email <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        </div>
      )}
    </form>
  );
}
