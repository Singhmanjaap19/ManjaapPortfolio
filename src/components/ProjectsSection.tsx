"use client";

import { useState } from "react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

export type ProjectFilterKey =
  | "all"
  | "freelance"
  | "python"
  | "ai"
  | "web"
  | "motion";

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: ReadonlyArray<[ProjectFilterKey, string]> = [
  ["all", "All"],
  ["freelance", "Freelance"],
  ["python", "Python"],
  ["ai", "AI / ML"],
  ["web", "UI/UX & Web"],
  ["motion", "Motion"],
];

function ProjectVisual({
  project,
  variantIndex,
}: {
  project: ProjectItem;
  variantIndex: number;
}) {
  return (
    <div className={`project-card__visual project-card__visual--${variantIndex}`}>
      <span className="project-card__index">{project.index}</span>
      {project.statusBadge && (
        <span className="project-card__status">{project.statusBadge}</span>
      )}
      <div className="project-card__art">
        {project.category === "freelance" && (
          <div className="art-editorial" aria-hidden="true">
            <span />
            <span />
          </div>
        )}
        {project.category === "motion" && (
          <>
            <div className="art-ring" />
            <div className="art-ring art-ring--inner" />
          </>
        )}
        {project.category === "ai" && (
          <div className="art-nodes" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        )}
        {project.category === "python" && (
          <div className="art-bars" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        )}
        {project.category === "web" && (
          <div className="art-lens" aria-hidden="true" />
        )}
        <span className="art-label">{project.visualLabel}</span>
      </div>
    </div>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilterKey>("all");

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="work" className="section section--tinted">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Selected Work</span>
            <h2 className="section-title">Featured Projects</h2>
          </div>
          <div
            className="filter-tabs"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {FILTER_OPTIONS.map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`filter-tab ${filter === key ? "is-active" : ""}`}
                role="tab"
                aria-selected={filter === key}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              className="project-card"
              data-category={project.category}
            >
              <ProjectVisual
                project={project}
                variantIndex={(idx % 4) + 1}
              />
              <div className="project-card__body">
                <div className="project-card__tags">
                  <span>{project.categoryLabel}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>
                <div className="project-card__footer">
                  <div className="project-card__stack">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="project-tech">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-card__actions">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-card__live"
                      >
                        Live WIP &#8599;
                      </a>
                    )}
                    <button
                      type="button"
                      className="project-card__btn"
                      onClick={() => onSelectProject(project)}
                    >
                      Case Study &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
