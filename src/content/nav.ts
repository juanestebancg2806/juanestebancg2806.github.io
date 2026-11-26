import type { NavItem, SheetMeta } from "../types/cv";

/** Implemented sections — used by section components. */
export const sheets = {
  profile: {
    id: "profile",
    title: "Profile",
  },
  experience: {
    id: "experience",
    title: "Experience",
  },
  projects: {
    id: "projects",
    title: "Projects",
  },
  educationAndCerts: {
    id: "educationAndCerts",
    title: "Education & certifications",
  },
  stack: {
    id: "stack",
    title: "Stack",
  },
  contact: {
    id: "contact",
    title: "Languages & contact",
  },
} as const satisfies Record<string, SheetMeta>;

/** Section index links. */
export const navItems: NavItem[] = [
  { label: "Profile", href: "#profile" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#educationAndCerts" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];
