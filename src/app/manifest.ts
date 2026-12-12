import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Manjaap Singh — Portfolio",
    short_name: "Manjaap Singh",
    description:
      "Portfolio of Manjaap Singh — Python Developer Intern at Suvrin Technologies, Freelance UI/UX & Modern Web Developer, Software Tester, and Prime 2.0 AI/ML learner.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f2ec",
    theme_color: "#06363a",
  };
}
