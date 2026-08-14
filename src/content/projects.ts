import type { Project } from "../types/cv";

export const projects: Project[] = [
  {
    name: "Salvavidas Colombia platform",
    kind: "client",
    overview: {
      description:
        "Operations platform for residential-pool lifeguards and admins: register bathers, log novedades (pool-rule breaches, maintenance, first-aid checks, accidents/incidents), and export Excel/PDF operational reports plus management PDFs with yearly charts. FastAPI + PostgreSQL API, React TypeScript client, Azure deployment.",
      liveUrl: "https://app.salvavidascolombia.com/",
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
        "Official marketing site for El Dorado Air Cargo S.A.S. (services, history, certifications, contact). Astro with React islands for live USD/EUR→COP rates and an interactive timeline; SEO via meta/OG tags, JSON-LD, sitemap, robots, and llm.txt.",
      liveUrl: "https://www.eldoradoaircargo.com/",
      repositoryUrl:
        "https://github.com/juanestebancg2806/dorado-air-cargo-website",
    },
    stack: ["Astro", "React.js", "Tailwind CSS", "TypeScript"],
  },
];
