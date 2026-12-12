"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { ACTIVE_FREELANCE_PROJECT, PROFILE } from "@/data/portfolio";
import { BrandLogo } from "@/components/BrandLogo";

interface FooterProps {
  onNavigate?: (targetId: string) => void;
}

const NAV_ITEMS = [
  { id: "scroll-stage", href: "/#scroll-stage", label: "Intro" },
  { id: "about", href: "/#about", label: "About" },
  { id: "experience", href: "/#experience", label: "Experience" },
  { id: "freelance", href: "/#freelance", label: "Freelance" },
  { id: "work", href: "/#work", label: "Projects" },
  { id: "skills", href: "/#skills", label: "Skills" },
  { id: "education", href: "/education", label: "Education", isPage: true },
];

export function Footer({ onNavigate }: FooterProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [copied, setCopied] = useState(false);

  const handleSectionLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    if (isHome && onNavigate) {
      e.preventDefault();
      onNavigate(targetId);
    }
  };

  const handleBackToTop = () => {
    if (isHome && onNavigate) {
      onNavigate("scroll-stage");
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand & Bio */}
          <div className="footer-brand-col">
            <Link
              href="/#scroll-stage"
              className="navbar-brand footer-brand"
              onClick={(e) => handleSectionLink(e, "scroll-stage")}
            >
              <BrandLogo size={42} />
              <span className="navbar-name">
                Manjaap <em>Singh</em>
              </span>
            </Link>
            <p className="footer-bio">
              Python &amp; Odoo Developer Intern at Suvrin Technologies,
              currently learning AI/ML in Apna College’s Prime 2.0 batch — and
              building modern websites, UI/UX, testing, and SEO for clients.
            </p>
            <div className="footer-meta">
              <span className="footer-meta__item">
                <MapPin size={14} />
                <span>{PROFILE.location}</span>
              </span>
              <div className="footer-email-row">
                <a href={`mailto:${PROFILE.email}`} className="footer-email">
                  <Mail size={14} />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  className="footer-copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <a
                href={`tel:${PROFILE.phone.replace(/[^+\d]/g, "")}`}
                className="footer-email"
              >
                <Phone size={14} />
                <span>{PROFILE.phone}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="footer-col">
            <h3 className="footer-col__title">Explore</h3>
            <ul className="footer-col__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  {item.isPage ? (
                    <Link href={item.href}>{item.label}</Link>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={(e) => handleSectionLink(e, item.id)}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Freelance & Client WIP */}
          <div className="footer-col">
            <h3 className="footer-col__title">Freelance</h3>
            <ul className="footer-col__list">
              <li>
                <Link
                  href="/#freelance"
                  onClick={(e) => handleSectionLink(e, "freelance")}
                >
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link
                  href="/#freelance"
                  onClick={(e) => handleSectionLink(e, "freelance")}
                >
                  Making Websites
                </Link>
              </li>
              <li>
                <Link
                  href="/#freelance"
                  onClick={(e) => handleSectionLink(e, "freelance")}
                >
                  Website &amp; Software Testing
                </Link>
              </li>
              <li>
                <Link
                  href="/#freelance"
                  onClick={(e) => handleSectionLink(e, "freelance")}
                >
                  Technical &amp; On-Page SEO
                </Link>
              </li>
              {ACTIVE_FREELANCE_PROJECT.liveUrl && (
                <li>
                  <a
                    href={ACTIVE_FREELANCE_PROJECT.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-ext-link"
                  >
                    <span>Makeup Artist Site (WIP)</span>
                    <ArrowUpRight size={13} />
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Column 4: Connect & Ecosystem */}
          <div className="footer-col">
            <h3 className="footer-col__title">Connect</h3>
            <ul className="footer-col__list">
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-ext-link"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-ext-link"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.suvrin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-ext-link"
                >
                  <span>Suvrin Technologies</span>
                  <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.apnacollege.in"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-ext-link"
                >
                  <span>Apna College</span>
                  <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with Next.js
            &amp; TypeScript.
          </span>
          <button
            type="button"
            className="footer-top-btn"
            onClick={handleBackToTop}
          >
            <span>Back to Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
