"use client";

import { useCallback, useRef, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { ScrollSequenceStage } from "@/components/ScrollSequenceStage";
import {
  AboutAndExperience,
  ContactAndFooter,
} from "@/components/PortfolioSections";
import { FreelanceSection } from "@/components/FreelanceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { ContactModal } from "@/components/ContactModal";
import type { ProjectItem } from "@/data/portfolio";

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [isContactOpen, setIsContactOpen] = useState(false);
  const scrollToFnRef = useRef<((targetId: string) => void) | null>(null);

  const registerScrollTo = useCallback((fn: (targetId: string) => void) => {
    scrollToFnRef.current = fn;
  }, []);

  const handleNavigate = useCallback((targetId: string) => {
    if (scrollToFnRef.current) {
      scrollToFnRef.current(targetId);
    } else {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <Navbar onNavigate={handleNavigate} />
      <ScrollSequenceStage
        onRegisterScrollTo={registerScrollTo}
        isModalOpen={selectedProject !== null || isContactOpen}
      />
      <main id="portfolio" className="portfolio">
        <AboutAndExperience onNavigate={handleNavigate} />
        <FreelanceSection
          onNavigate={handleNavigate}
          onSelectProject={setSelectedProject}
        />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <SkillsSection />
        <ContactAndFooter
          onNavigate={handleNavigate}
          onOpenContact={() => setIsContactOpen(true)}
        />
      </main>
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  );
}
