"use client";

import { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal is-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__panel">
        <button
          className="modal__close"
          type="button"
          aria-label="Close case study"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <span className="eyebrow">
          {project.categoryLabel} &middot; {project.year}
        </span>
        <h3 id="modal-title" className="modal__title">
          {project.title}
        </h3>
        <p className="modal__summary">{project.summary}</p>

        <div className="modal__stack">
          {project.stack.map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="modal__highlights">
          {project.highlights.map((item) => (
            <div key={item} className="modal__highlight">
              &bull;&nbsp;&nbsp;{item}
            </div>
          ))}
        </div>

        {project.liveUrl && (
          <div className="modal__actions">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--primary btn--sm"
            >
              <span>Open Live WIP Preview</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
