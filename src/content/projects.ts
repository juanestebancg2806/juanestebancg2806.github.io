import type { Project } from "../types/cv";

export const projects: Project[] = [
  {
    name: "Salvavidas Colombia website",
    kind: "client",
    overview: {
      description:
        "Commercial marketing site for Salvavidas Colombia (services, cities, careers, contact, and WhatsApp quote flow). Astro static site with React islands for quote and job-application forms; feature-based architecture, SEO/JSON-LD/llms.txt, and Azure Static Web Apps provisioned with Terraform and deployed via GitHub Actions.",
      liveUrl: "https://salvavidascolombia.com/",
    },
    stack: [
      "Astro",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Terraform",
      "Azure",
      "GitHub Actions",
    ],
  },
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
  {
    name: "Hospitalization risk predictor",
    kind: "personal",
    overview: {
      description:
        "Master's Applied AI project: ML pipeline to predict 12-month hospitalization risk for diabetes and hypertension patients from clinical, demographic, and utilization data. Compared Logistic Regression, Random Forest, XGBoost, and LightGBM with class-imbalance handling; production model meets precision@15% and lift@15% KPIs. Served via FastAPI (Lambda Function URL) and a React SPA on S3/CloudFront, with Terraform and GitHub Actions for AWS deploy.",
      liveUrl: "https://d3nveqb230w0fp.cloudfront.net/",
      repositoryUrl:
        "https://github.com/juanestebancg2806/hospitalization-risk-predictor",
    },
    stack: [
      "Python",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "FastAPI",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Terraform",
      "AWS",
      "GitHub Actions",
    ],
  },
];

