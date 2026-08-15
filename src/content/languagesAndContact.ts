import type { Contact, Language } from "../types/cv";

export const languages: Language[] = [
  { name: "English", level: "Fluent" },
  { name: "Spanish", level: "Native" },
];

/** Short CTA labels for the closing sheet (subset of contacts). */
export const reachOut: Contact[] = [
  {
    href: "mailto:juanestebancg2806@gmail.com",
    label: "Email",
  },
  {
    href: "https://www.linkedin.com/in/juanestebancg/",
    label: "LinkedIn",
    external: true,
  },
  {
    href: "https://github.com/juanestebancg2806",
    label: "GitHub",
    external: true,
  },
];
