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
  educationAndCerts: {
    id: "educationAndCerts",
    title: "Education & certifications",
    sheetTitle: "Sheet 04",
    color: "var(--color-violet-text)",
  },
  stack: {
    id: "stack",
    title: "Stack index",
    sheetTitle: "Sheet 05",
    color: "var(--color-ink-muted)",
  },
  contact: {
    id: "contact",
    title: "Languages & contact",
    sheetTitle: "Sheet 06",
    color: "var(--color-amber-text)",
  },
} as const satisfies Record<string, SheetMeta>;

/** Sheet index links. */
export const navItems: NavItem[] = [
  { label: "Profile", href: "#profile" },
  { label: "Experience log", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education & certifications", href: "#educationAndCerts" },
  { label: "Stack index", href: "#stack" },
  { label: "Languages & contact", href: "#contact" },
];
