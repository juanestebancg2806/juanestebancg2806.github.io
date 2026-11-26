import type { Contact } from "../types/cv";

export const site = {
  name: "Juan Esteban Cardona García",
  role: "Senior Software Engineer",
  badge: "Nearly 5 yrs · full-stack & applied AI",
  tagline:
    "Designing and shipping web, mobile, and cloud systems — from queue workers to React Native launches.",
  rev: "2026.11 — Cali, CO",
  url: "https://juanestebancg2806.github.io",
  title: "Juan Esteban Cardona - Senior Software Engineer",
  description:
    "Juan Esteban Cardona García — Senior Software Engineer in Cali, Colombia. Full-stack web, mobile, and backend with TypeScript, React, React Native, Node.js, Java, and AWS.",
} as const;

export const contacts: Contact[] = [
  { href: "tel:+573108425208", label: "+57 310 842 5208" },
  {
    href: "mailto:juanestebancg2806@gmail.com",
    label: "juanestebancg2806@gmail.com",
  },
  {
    href: "https://github.com/juanestebancg2806",
    label: "github.com/juanestebancg2806",
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/juanestebancg/",
    label: "linkedin.com/in/juanestebancg",
    external: true,
  },
];
