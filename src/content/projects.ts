import type { Project } from "../types/cv";

export const projects: Project[] = [
  {
    name: "Lifeguard management system",
    kind: "client",
    overview: {
      description:
        "Operations platform for Salvavidas Colombia: residential-pool lifeguards register bathers, log incidents and accidents across buildings, and generate consolidated Excel/PDF reports with analytics. FastAPI + PostgreSQL backend with a React TypeScript client, deployed on Azure with Terraform.",
    },
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "React.js",
      "TypeScript",
      "Azure",
    ],
  },
  {
    name: "El Dorado Air Cargo website",
    kind: "client",
    overview: {
      description:
        "Official marketing site for El Dorado Air Cargo S.A.S., a Colombian air freight company. Built as a performance- and SEO-focused Astro site with React islands, meta/OG tags, JSON-LD, sitemap, and robots/llm crawler config.",
      repositoryUrl:
        "https://github.com/juanestebancg2806/dorado-air-cargo-website",
    },
    stack: ["Astro", "React.js", "Tailwind CSS", "TypeScript"],
  },
];
