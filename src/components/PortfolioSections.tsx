"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  GraduationCap,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import {
  FEATURED_INTERNSHIP,
  PRIME_AI_ML_COURSE,
  PROFILE,
  PROFILE_MODES,
  type ProfileMode,
} from "@/data/portfolio";

interface SectionNavProps {
  onNavigate: (targetId: string) => void;
}

export function AboutAndExperience({ onNavigate }: SectionNavProps) {
  const industryModes = PROFILE_MODES.filter((m) => m.track === "industry");
  const freelanceModes = PROFILE_MODES.filter((m) => m.track === "freelance");

  const [activeIndustryId, setActiveIndustryId] = useState<ProfileMode["id"]>("suvrin");
  const [activeFreelanceId, setActiveFreelanceId] = useState<ProfileMode["id"]>("uiux");
  const [profileCopied, setProfileCopied] = useState(false);

  const activeIndustry =
    industryModes.find((mode) => mode.id === activeIndustryId) ?? industryModes[0];
  const activeFreelance =
    freelanceModes.find((mode) => mode.id === activeFreelanceId) ?? freelanceModes[0];

  const handleCopyProfileEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setProfileCopied(true);
      setTimeout(() => setProfileCopied(false), 1800);
    } catch {
      setProfileCopied(true);
    }
  };
  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* About / Intro */}
      <section id="about" className="intro section">
        <div className="container">
          <div className="intro__meta reveal">
            <span className="status-pill">
              <span className="status-pill__dot" />
              {PROFILE.availability}
            </span>
            <span className="intro__location">{PROFILE.location}</span>
          </div>

          <h2 className="intro__headline reveal">
            {PROFILE.headlineLead} <em>{PROFILE.headlineAccent}</em>{" "}
            {PROFILE.headlineTail}
          </h2>

          <div className="intro__grid reveal">
            <p className="intro__lead">{PROFILE.bio}</p>
            <div className="intro__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleCopyProfileEmail}
              >
                {profileCopied ? (
                  <>
                    <Check size={16} style={{ marginRight: "0.45rem" }} />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} style={{ marginRight: "0.45rem" }} />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
              <a
                href="#freelance"
                className="btn btn--ghost"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("freelance");
                }}
              >
                Freelance Work
              </a>
            </div>
          </div>

          {/* Dual-Track Interactive Profile: Industry vs Freelance */}
          <div className="dual-profile-grid reveal">
            {/* Track 1: Industry & Learning */}
            <article className="track-panel track-panel--industry">
              <div className="track-panel__top">
                <span className="track-badge track-badge--industry">
                  <span className="status-dot" aria-hidden="true" />
                  <span>Industry Track</span>
                </span>
                <span className="track-panel__caption">Internship &amp; AI/ML</span>
              </div>

              <div
                className="track-tabs"
                role="tablist"
                aria-label="Industry roles and training"
              >
                {industryModes.map((mode) => {
                  const isActive = mode.id === activeIndustry.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`track-tab ${isActive ? "is-active" : ""}`}
                      onClick={() => setActiveIndustryId(mode.id)}
                    >
                      {mode.tabLabel}
                    </button>
                  );
                })}
              </div>

              <div className="track-panel__body" role="tabpanel">
                <span className="eyebrow">{activeIndustry.badge}</span>
                <h3 className="track-panel__title">{activeIndustry.title}</h3>
                <p className="track-panel__summary">{activeIndustry.summary}</p>
                <ul className="track-panel__points">
                  {activeIndustry.points.map((point) => (
                    <li key={point}>
                      <span className="resp-dot" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="track-panel__footer">
                  <div className="track-panel__tools">
                    {activeIndustry.tools.map((tool) => (
                      <span key={tool} className="tech-chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => onNavigate(activeIndustry.targetSection)}
                  >
                    <span>{activeIndustry.ctaLabel}</span>
                    <ArrowRight size={14} style={{ marginLeft: "0.35rem" }} />
                  </button>
                </div>
              </div>
            </article>

            {/* Track 2: Freelance Practice */}
            <article className="track-panel track-panel--freelance">
              <div className="track-panel__top">
                <span className="track-badge track-badge--freelance">
                  <Sparkles size={13} />
                  <span>Freelance Track</span>
                </span>
                <span className="track-panel__caption">Client Skills</span>
              </div>

              <div
                className="track-tabs"
                role="tablist"
                aria-label="Freelance skills"
              >
                {freelanceModes.map((mode) => {
                  const isActive = mode.id === activeFreelance.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`track-tab ${isActive ? "is-active" : ""}`}
                      onClick={() => setActiveFreelanceId(mode.id)}
                    >
                      {mode.tabLabel}
                    </button>
                  );
                })}
              </div>

              <div className="track-panel__body" role="tabpanel">
                <span className="eyebrow">{activeFreelance.badge}</span>
                <h3 className="track-panel__title">{activeFreelance.title}</h3>
                <p className="track-panel__summary">{activeFreelance.summary}</p>
                <ul className="track-panel__points">
                  {activeFreelance.points.map((point) => (
                    <li key={point}>
                      <span className="resp-dot" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="track-panel__footer">
                  <div className="track-panel__tools">
                    {activeFreelance.tools.map((tool) => (
                      <span key={tool} className="tech-chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => onNavigate(activeFreelance.targetSection)}
                  >
                    <span>{activeFreelance.ctaLabel}</span>
                    <ArrowRight size={14} style={{ marginLeft: "0.35rem" }} />
                  </button>
                </div>
              </div>
            </article>
          </div>

          <div className="metrics reveal">
            <button
              type="button"
              className="metric metric--interactive"
              onClick={() => {
                setActiveIndustryId("suvrin");
                onNavigate("experience");
              }}
            >
              <span className="metric__value">Suvrin Tech</span>
              <span className="metric__label">
                Python &amp; Odoo Developer Intern · Industry Software Dev
              </span>
            </button>
            <button
              type="button"
              className="metric metric--interactive"
              onClick={() => {
                setActiveFreelanceId("web");
                onNavigate("freelance");
              }}
            >
              <span className="metric__value">Freelance Studio</span>
              <span className="metric__label">
                UI/UX, Making Websites, Testing &amp; Technical SEO
              </span>
            </button>
            <button
              type="button"
              className="metric metric--interactive"
              onClick={() => {
                setActiveIndustryId("prime");
                onNavigate("experience");
              }}
            >
              <span className="metric__value">Prime 2.0</span>
              <span className="metric__label">
                Currently learning AI / ML &amp; GenAI at Apna College
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Experience & Prime 2.0 AI/ML Training */}
      <section id="experience" className="section section--tinted">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">Experience &amp; Training</span>
              <h2 className="section-title">Industry &amp; AI/ML Track</h2>
            </div>
            <p className="section-subtitle">
              Real-world software development alongside structured Machine
              Learning &amp; Deep Learning engineering.
            </p>
          </div>

          <div className="experience-stack">
            {/* Suvrin Technologies Internship */}
            <article className="internship-card reveal">
              <div className="internship-card__top">
                <div>
                  <div className="internship-badges">
                    <span className="internship-badge internship-badge--highlight">
                      <CheckCircle2 size={14} />
                      {FEATURED_INTERNSHIP.typeBadge}
                    </span>
                    <span className="internship-badge">
                      <Terminal size={14} />
                      {FEATURED_INTERNSHIP.department}
                    </span>
                  </div>
                  <h3 className="internship-card__role">
                    {FEATURED_INTERNSHIP.role}
                  </h3>
                  <p className="internship-card__company">
                    {FEATURED_INTERNSHIP.company}
                    {FEATURED_INTERNSHIP.website && (
                      <a
                        href={FEATURED_INTERNSHIP.website}
                        target="_blank"
                        rel="noreferrer"
                        className="internship-link"
                      >
                        <span>suvrin.com</span>
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </p>
                </div>

                <div className="internship-meta">
                  <div className="internship-meta__item">
                    <Calendar size={15} />
                    <span>{FEATURED_INTERNSHIP.period}</span>
                  </div>
                  <div className="internship-meta__item">
                    <MapPin size={15} />
                    <span>{FEATURED_INTERNSHIP.location}</span>
                  </div>
                  {FEATURED_INTERNSHIP.reportingTo && (
                    <div className="internship-meta__item">
                      <Briefcase size={15} />
                      <span>Reporting to {FEATURED_INTERNSHIP.reportingTo}</span>
                    </div>
                  )}
                </div>
              </div>

              <p className="internship-card__summary">
                {FEATURED_INTERNSHIP.summary}
              </p>

              <div className="internship-resp">
                <span className="internship-resp__label">
                  Key Roles &amp; Responsibilities
                </span>
                <ul className="internship-resp__grid">
                  {FEATURED_INTERNSHIP.responsibilities.map((item) => (
                    <li key={item} className="internship-resp__item">
                      <span className="resp-dot" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Apna College Prime 2.0 AI/ML Batch */}
            <article className="training-card reveal">
              <div className="internship-card__top">
                <div>
                  <div className="internship-badges">
                    <span className="internship-badge internship-badge--ai">
                      <span className="status-dot" />
                      {PRIME_AI_ML_COURSE.statusLabel}
                    </span>
                    <span className="internship-badge">
                      <Sparkles size={14} />
                      {PRIME_AI_ML_COURSE.program} &middot; AI/ML Batch
                    </span>
                    <span className="internship-badge">
                      <GraduationCap size={14} />
                      {PRIME_AI_ML_COURSE.provider}
                    </span>
                  </div>
                  <h3 className="internship-card__role">
                    {PRIME_AI_ML_COURSE.program} — {PRIME_AI_ML_COURSE.batch}
                  </h3>
                  <p className="internship-card__company">
                    {PRIME_AI_ML_COURSE.provider}
                    <a
                      href={PRIME_AI_ML_COURSE.website}
                      target="_blank"
                      rel="noreferrer"
                      className="internship-link"
                    >
                      <span>apnacollege.in</span>
                      <ExternalLink size={13} />
                    </a>
                  </p>
                </div>

                <div className="internship-meta">
                  <div className="internship-meta__item">
                    <Calendar size={15} />
                    <span>{PRIME_AI_ML_COURSE.duration}</span>
                  </div>
                  <div className="internship-meta__item">
                    <Terminal size={15} />
                    <span>Python · ML · DL · GenAI · AI Stack</span>
                  </div>
                </div>
              </div>

              <p className="internship-card__summary">
                {PRIME_AI_ML_COURSE.summary}
              </p>

              <div className="training-modules">
                {PRIME_AI_ML_COURSE.modules.map((mod) => (
                  <div key={mod.phase} className="training-module">
                    <span className="training-module__phase">{mod.phase}</span>
                    <h4 className="training-module__title">{mod.title}</h4>
                    <ul className="training-module__list">
                      {mod.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="training-tools">
                <span className="internship-resp__label">
                  Core Libraries &amp; Ecosystem
                </span>
                <div className="training-tools__list">
                  {PRIME_AI_ML_COURSE.tools.map((tool) => (
                    <span key={tool} className="tech-chip">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

interface ContactFooterProps extends SectionNavProps {
  onOpenContact: () => void;
}

export function ContactAndFooter({
  onNavigate,
  onOpenContact,
}: ContactFooterProps) {
  return (
    <>
      {/* Contact */}
      <section id="contact" className="section section--tinted contact-section">
        <div className="container">
          <div className="contact-box reveal">
            <span className="eyebrow">Start a Conversation</span>
            <h2 className="contact-box__title">
              Let’s build something <em>memorable</em> together.
            </h2>
            <p className="contact-box__desc">
              Available for freelance UI/UX, modern website, testing &amp; SEO
              commissions.
            </p>
            <div className="contact-box__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={onOpenContact}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </>
  );
}
