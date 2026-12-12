"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

const NAV_LINKS: ReadonlyArray<{
  id: string;
  href: string;
  label: string;
  isPage?: boolean;
}> = [
  { id: "scroll-stage", href: "/#scroll-stage", label: "Intro" },
  { id: "about", href: "/#about", label: "About" },
  { id: "experience", href: "/#experience", label: "Experience" },
  { id: "freelance", href: "/#freelance", label: "Freelance" },
  { id: "work", href: "/#work", label: "Work" },
  { id: "skills", href: "/#skills", label: "Skills" },
  { id: "education", href: "/education", label: "Education", isPage: true },
];

interface NavbarProps {
  onNavigate?: (targetId: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(!isHome);
  const [activeId, setActiveId] = useState(
    pathname === "/education" ? "education" : "scroll-stage"
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setScrolled(true);
      setActiveId(pathname === "/education" ? "education" : "");
      return;
    }

    const updateNavState = () => {
      const portfolioEl = document.getElementById("portfolio");
      if (portfolioEl) {
        setScrolled(portfolioEl.getBoundingClientRect().top <= 110);
      }

      const sectionIds = [
        "scroll-stage",
        "about",
        "experience",
        "freelance",
        "work",
        "skills",
        "contact",
      ];
      const threshold = 160;
      let current = "scroll-stage";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateNavState();
    window.addEventListener("scroll", updateNavState, { passive: true });
    return () => window.removeEventListener("scroll", updateNavState);
  }, [isHome, pathname]);

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    setMobileOpen(false);
    if (isHome && onNavigate) {
      e.preventDefault();
      onNavigate(targetId);
    }
  };

  return (
    <header className={`navbar-wrap ${scrolled ? "is-scrolled" : ""}`}>
      <div className="navbar-pill">
        <Link
          href="/#scroll-stage"
          className="navbar-brand"
          onClick={(e) => handleSectionClick(e, "scroll-stage")}
        >
          <BrandLogo size={38} />
          <span className="navbar-name">
            Manjaap <em>Singh</em>
          </span>
        </Link>

        <nav className="navbar-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) =>
            item.isPage ? (
              <Link
                key={item.id}
                href={item.href}
                className={`navbar-link ${activeId === item.id ? "is-active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ) : (
              <Link
                key={item.id}
                href={item.href}
                className={`navbar-link ${activeId === item.id ? "is-active" : ""}`}
                onClick={(e) => handleSectionClick(e, item.id)}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="navbar-actions">
          <span
            className="navbar-status"
            title="Python Developer Intern at Suvrin Technologies"
          >
            <span className="status-dot" />
            <span className="navbar-status__text">Suvrin Intern</span>
          </span>
          <Link
            href="/#contact"
            className="navbar-cta"
            onClick={(e) => handleSectionClick(e, "contact")}
          >
            <span>Let’s Talk</span>
            <ArrowUpRight size={15} strokeWidth={2.2} />
          </Link>
          <button
            type="button"
            className="navbar-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="navbar-mobile">
          {NAV_LINKS.map((item) =>
            item.isPage ? (
              <Link
                key={item.id}
                href={item.href}
                className={`navbar-mobile__link ${activeId === item.id ? "is-active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ) : (
              <Link
                key={item.id}
                href={item.href}
                className={`navbar-mobile__link ${activeId === item.id ? "is-active" : ""}`}
                onClick={(e) => handleSectionClick(e, item.id)}
              >
                {item.label}
              </Link>
            )
          )}
          <Link
            href="/#contact"
            className="navbar-mobile__link navbar-mobile__cta"
            onClick={(e) => handleSectionClick(e, "contact")}
          >
            Let’s Talk
          </Link>
        </div>
      )}
    </header>
  );
}
