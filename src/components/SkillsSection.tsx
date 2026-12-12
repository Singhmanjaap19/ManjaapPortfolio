"use client";

import { useState } from "react";
import { Clock, Lightbulb, Users, Zap } from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";

type SkillFilterKey = "all" | SkillGroup["id"];

const FILTER_OPTIONS: ReadonlyArray<[SkillFilterKey, string]> = [
  ["all", "All Skills"],
  ["languages", "Languages"],
  ["web", "Web & DB"],
  ["aiml", "Data & AI/ML"],
  ["tools", "Tools"],
  ["soft", "Soft Skills"],
];

function SoftSkillIcon({ name }: { name: string }) {
  switch (name) {
    case "Quick Learner":
      return <Zap size={18} />;
    case "Team Collaboration":
      return <Users size={18} />;
    case "Problem Solving":
      return <Lightbulb size={18} />;
    default:
      return <Clock size={18} />;
  }
}

export function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilterKey>("all");

  const visibleGroups =
    filter === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === filter);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Technical Arsenal</span>
            <h2 className="section-title">Skills &amp; Technologies</h2>
          </div>
          <div
            className="filter-tabs"
            role="tablist"
            aria-label="Filter skills by category"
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

        <div className="skills-stack">
          {visibleGroups.map((group) => (
            <article key={group.id} className="skills-group-card">
              <div className="skills-group-card__head">
                <div>
                  <span className="eyebrow">{group.eyebrow}</span>
                  <h3 className="skills-group-card__title">{group.title}</h3>
                </div>
                <p className="skills-group-card__desc">{group.description}</p>
              </div>

              <div className="skills-icon-grid">
                {group.skills.map((skill) => (
                  <div
                    key={`${group.id}-${skill.name}`}
                    className="skill-pill-card"
                  >
                    <div className="skill-pill-card__icon" aria-hidden="true">
                      {skill.iconUrl ? (
                        <img
                          src={skill.iconUrl}
                          alt=""
                          width={26}
                          height={26}
                          loading="lazy"
                        />
                      ) : (
                        <SoftSkillIcon name={skill.name} />
                      )}
                    </div>
                    <div className="skill-pill-card__text">
                      <span className="skill-pill-card__name">{skill.name}</span>
                      {skill.detail && (
                        <span className="skill-pill-card__detail">
                          {skill.detail}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
