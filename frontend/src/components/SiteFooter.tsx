import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { companyContact } from "@/lib/enterprise";
import { services } from "@/lib/services";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link className="brand footer-brand" href="/" aria-label="Shreepad Infotech home">
              <span className="brand-mark">
                <Image src="/images/shreepad-mark.svg" alt="" width={36} height={36} />
              </span>
              <span className="brand-name">
                <span>Shreepad</span>
                <span>Infotech</span>
              </span>
            </Link>
            <p className="footer-summary">
              Engineering resilient digital platforms, practical AI workflows, and secure cloud foundations for forward-looking enterprises.
            </p>
            <a className="footer-whatsapp" href={companyContact.whatsappHref} target="_blank" rel="noreferrer">
              <MessageSquare size={15} />
              <span>Chat on WhatsApp ({companyContact.whatsappDisplay})</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="footer-col">
            <h3>Capabilities</h3>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Company</h3>
            <ul>
              <li><Link href="/industries">Industries</Link></li>
              <li><Link href="/about">Delivery Methodology</Link></li>
              <li><Link href="/solutions">Solution Architectures</Link></li>
              <li><Link href="/insights">Insights &amp; AI Guide</Link></li>
              <li><Link href="/about">About Shreepad</Link></li>
              <li><Link href="/careers">Careers</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Connect</h3>
            <ul className="footer-contact-list">
              <li>
                <a href={companyContact.mapsHref} target="_blank" rel="noreferrer">
                  <MapPin size={15} />
                  <span>
                    {companyContact.addressLine1}, {companyContact.addressLine2}
                  </span>
                </a>
              </li>
              <li>
                <a href={companyContact.phoneHref}>
                  <Phone size={15} />
                  <span>{companyContact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${companyContact.email}`}>
                  <Mail size={15} />
                  <span>{companyContact.email}</span>
                </a>
              </li>
              <li>
                <Link className="footer-cta-link" href="/contact">
                  Start a conversation <ArrowUpRight size={14} />
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-policies">
            <h3>Policies &amp; help</h3>
            <ul>
              <li><Link href="/policies/terms-and-conditions">Terms &amp; Conditions</Link></li>
              <li><Link href="/policies/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/policies/refund-policy">Refund Policy</Link></li>
              <li><Link href="/policies/integrated-policy">Integrated Policy</Link></li>
              <li><Link href="/policies/faqs">Frequently Asked Questions (FAQs)</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="copyright">© 2026 SHREEPAD INFOTECH. ALL RIGHTS RESERVED.</span>
          <span className="footer-motto">STRATEGY · ENGINEERING · DIGITAL TRUST</span>
        </div>
      </div>
    </footer>
  );
}
