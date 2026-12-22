"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { industries, solutionBlueprints } from "@/lib/enterprise";
import { services } from "@/lib/services";

const navigation = [
  { label: "Services", href: "/services", items: services.map((item) => ({ title: item.title, href: `/services/${item.slug}`, text: item.text })) },
  { label: "Industries", href: "/industries", items: industries.map((item) => ({ title: item.label, href: "/industries", text: item.summary })) },
  { label: "Solutions", href: "/solutions", items: solutionBlueprints.map((item) => ({ title: item.title, href: "/solutions", text: item.summary })) },
  { label: "Insights", href: "/insights", items: [{ title: "Perspectives & insights", href: "/insights", text: "Ideas on digital leadership, technology, and transformation." }, { title: "AI Solution Guide", href: "/insights", text: "Explore practical starting points for your next initiative." }] },
  { label: "About", href: "/about", items: [{ title: "Who we are", href: "/about", text: "Meet your technology consulting and engineering partner." }, { title: "How we deliver", href: "/about", text: "See our approach from discovery through operations." }] },
  { label: "Careers", href: "/careers", items: [{ title: "Open opportunities", href: "/careers", text: "Explore roles for engineers, architects, and problem-solvers." }, { title: "Share your profile", href: "/careers", text: "Connect with the Shreepad Infotech hiring team." }] },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  return (
    <header className="site-header" onKeyDown={(event) => { if (event.key === "Escape") setActiveMenu(null); }}>
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Shreepad Infotech home" onClick={() => { setMenuOpen(false); setActiveMenu(null); }}>
          <span className="brand-mark"><Image src="/images/shreepad-mark.svg" alt="" width={38} height={38} priority /></span>
          <span className="brand-name"><span>Shreepad</span><span>Infotech</span></span>
        </Link>

        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          {navigation.map((item) => (
            <div className={`nav-item ${activeMenu === item.label ? "nav-item-open" : ""}`} key={item.href} onMouseEnter={() => setActiveMenu(item.label)} onMouseLeave={() => setActiveMenu(null)}>
              <div className="nav-item-heading">
                <Link href={item.href} onClick={() => { setMenuOpen(false); setActiveMenu(null); }}>{item.label}</Link>
                <button className="nav-disclosure" type="button" aria-label={`Show ${item.label} sections`} aria-expanded={activeMenu === item.label} onClick={() => setActiveMenu(activeMenu === item.label ? null : item.label)}><ChevronDown size={14} /></button>
              </div>
              <div className="nav-popover" aria-label={`${item.label} sections`}>
                <div className="nav-popover-heading"><span>{item.label}</span><Link href={item.href} onClick={() => { setMenuOpen(false); setActiveMenu(null); }}>View all <ArrowUpRight size={14} /></Link></div>
                <div className="nav-popover-grid">
                  {item.items.map((subItem) => <Link className="nav-popover-card" href={subItem.href} key={subItem.title} onClick={() => { setMenuOpen(false); setActiveMenu(null); }}><strong>{subItem.title}<ArrowRight size={14} /></strong><span>{subItem.text}</span></Link>)}
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="header-cta" href="/contact">Contact us <ArrowUpRight size={15} /></Link>
          <button className="mobile-menu-toggle" type="button" onClick={() => { setMenuOpen((prev) => !prev); setActiveMenu(null); }} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
    </header>
  );
}
