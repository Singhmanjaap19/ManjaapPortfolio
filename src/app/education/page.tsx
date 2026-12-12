import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Calendar, GraduationCap, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EDUCATION_HISTORY } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Academic background of Manjaap Singh — Bachelor of Information Technology (2021–2025) at Seth Jai Parkash Mukand Lal Institute of Engineering & Technology, Radaur, and Vishvas Public School, Shahabad.",
  alternates: {
    canonical: "/education",
  },
  openGraph: {
    title: "Education | Manjaap Singh",
    description:
      "Academic background of Manjaap Singh — Bachelor of Information Technology, Senior Secondary, and Secondary education.",
    url: "https://manjaapsingh.com/education",
  },
};

export default function EducationPage() {
  return (
    <>
      <Navbar />

      <main className="edu-page">
        <section className="edu-hero section">
          <div className="container">
            <Link href="/" className="edu-back">
              <ArrowLeft size={15} />
              <span>Back to Portfolio</span>
            </Link>

            <div className="edu-hero__head">
              <span className="eyebrow">Academic Background</span>
              <h1 className="edu-hero__title">
                Education &amp; <em>Foundations.</em>
              </h1>
              <p className="edu-hero__lead">
                Core computer science, mathematics, and engineering coursework
                shaping my work as a Python Developer, UI/UX &amp; Modern Web
                Builder.
              </p>
            </div>

            <div className="edu-timeline">
              {EDUCATION_HISTORY.map((item, idx) => (
                <article key={item.degree} className="edu-card">
                  <div className="edu-card__top">
                    <div>
                      <div className="internship-badges">
                        <span className="internship-badge internship-badge--highlight">
                          <GraduationCap size={14} />
                          <span>{item.levelLabel}</span>
                        </span>
                        <span className="internship-badge">
                          <Calendar size={14} />
                          <span>{item.period}</span>
                        </span>
                      </div>

                      <h2 className="edu-card__degree">{item.degree}</h2>
                      <p className="edu-card__inst">
                        <MapPin size={15} />
                        <span>{item.institution}</span>
                      </p>
                    </div>

                    <span className="edu-card__num">0{idx + 1}</span>
                  </div>

                  <div className="edu-card__coursework">
                    <span className="edu-card__cw-label">
                      <BookOpen size={14} />
                      <span>{item.courseworkLabel}</span>
                    </span>
                    <div className="edu-card__chips">
                      {item.coursework.map((subject) => (
                        <span key={subject} className="tech-chip">
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="edu-cta-bar">
              <div>
                <span className="eyebrow">Continue Exploring</span>
                <h2 className="edu-cta-bar__title">
                  See how this foundation translates into live projects.
                </h2>
              </div>
              <div className="edu-cta-bar__actions">
                <Link href="/#experience" className="btn btn--primary btn--sm">
                  <span>Experience &amp; Prime 2.0</span>
                  <ArrowRight size={15} style={{ marginLeft: "0.4rem" }} />
                </Link>
                <Link href="/#work" className="btn btn--ghost btn--sm">
                  <span>Featured Projects</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
