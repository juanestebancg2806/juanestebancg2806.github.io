import type { NavItem, SheetMeta } from "../types/cv";

/** Implemented sheets only — used by sheet components. */
export const sheets = {
  profile: {
    id: "profile",
    title: "Profile",
    sheetTitle: "Sheet 01",
    color: "var(--color-structural)",
  },
  experience: {
    id: "experience",
    title: "Experience log",
    sheetTitle: "Sheet 02",
    color: "var(--color-blue-text)",
  },
  projects: {
    id: "projects",
    title: "Projects",
    sheetTitle: "Sheet 03",
    color: "var(--color-rose-text)",
  },
} as const satisfies Record<string, SheetMeta>;

/** Sheet index links (matches current nav / mock destinations). */
export const navItems: NavItem[] = [
  { label: "Profile", href: "#profile" },
  { label: "Experience log", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education & Certifications", href: "#education" },
  { label: "Stack index", href: "#stack-index" },
  { label: "Languages & Contact", href: "#contact" },
];
