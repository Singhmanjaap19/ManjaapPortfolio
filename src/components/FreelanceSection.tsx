"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Palette,
} from "lucide-react";
import {
  ACTIVE_FREELANCE_PROJECT,
  FREELANCE_SERVICES,
  PROJECTS,
  type ProjectItem,
} from "@/data/portfolio";

interface FreelanceSectionProps {
  onNavigate: (targetId: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function FreelanceSection({
  onNavigate,
  onSelectProject,
}: FreelanceSectionProps) {
  const makeupProject = PROJECTS.find((p) => p.id === "makeup-artist");

  return (
    <section id="freelance" className="section">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Freelance &amp; Client Commissions</span>
            <h2 className="section-title">Modern Web &amp; UI/UX</h2>
          </div>
          <div className="freelance-head-right">
            <p className="section-subtitle">
              Available for freelance projects across UI/UX design, making
              modern websites, thorough testing, and technical SEO.
            </p>
            <a
              href="#contact"
              className="btn btn--primary btn--sm"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("contact");
              }}
            >
              <span>Book a Project</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Active Client Commission: Makeup Artist Website */}
        <article className="client-spotlight reveal">
          <div className="client-spotlight__top">
            <div>
              <div className="internship-badges">
                <span className="internship-badge internship-badge--highlight">
                  <CheckCircle2 size={14} />
                  {ACTIVE_FREELANCE_PROJECT.engagementBadge}
                </span>
                <span className="internship-badge internship-badge--progress">
                  <Clock size={14} />
                  {ACTIVE_FREELANCE_PROJECT.progressBadge}
                </span>
                <span className="internship-badge">
                  <Palette size={14} />
                  {ACTIVE_FREELANCE_PROJECT.role}
                </span>
              </div>
              <h3 className="internship-card__role">
                {ACTIVE_FREELANCE_PROJECT.projectTitle}
              </h3>
              <p className="internship-card__company">
                <span>{ACTIVE_FREELANCE_PROJECT.clientType}</span>
                {ACTIVE_FREELANCE_PROJECT.liveUrl && (
                  <a
                    href={ACTIVE_FREELANCE_PROJECT.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="internship-link"
                  >
                    <span>makeup-artist-omega.vercel.app</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </p>
            </div>

            <div className="client-spotlight__actions">
              {ACTIVE_FREELANCE_PROJECT.liveUrl && (
                <a
                  href={ACTIVE_FREELANCE_PROJECT.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary btn--sm"
                >
                  <span>Live WIP Preview</span>
                  <ArrowUpRight size={15} />
                </a>
              )}
              {makeupProject && (
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => onSelectProject(makeupProject)}
                >
                  Project Overview &rarr;
                </button>
              )}
            </div>
          </div>

          <p className="internship-card__summary">
            {ACTIVE_FREELANCE_PROJECT.summary}
          </p>

          <div className="internship-resp">
            <span className="internship-resp__label">
              Active Build Deliverables
            </span>
            <ul className="internship-resp__grid">
              {ACTIVE_FREELANCE_PROJECT.deliverables.map((item) => (
                <li key={item} className="internship-resp__item">
                  <span className="resp-dot" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="training-tools client-spotlight__tools">
            <div className="training-tools__list">
              {ACTIVE_FREELANCE_PROJECT.stack.map((tech) => (
                <span key={tech} className="tech-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* Freelance Modern Web & UI/UX Pillars */}
        <div className="freelance-grid">
          {FREELANCE_SERVICES.map((service) => (
            <div key={service.num} className="freelance-card reveal">
              <div className="freelance-card__head">
                <span className="craft-card__num">{service.num}</span>
                <Layers size={16} className="freelance-card__icon" />
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
