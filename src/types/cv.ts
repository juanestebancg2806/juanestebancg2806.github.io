export interface Contact {
  href: string;
  label: string;
  external?: boolean;
}

export interface Experience {
  date: string;
  role: string;
  company: string;
  responsibilities: string[];
  stack: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SheetMeta {
  id: string;
  title: string;
}

export type ProjectKind = "personal" | "client";

export interface Project {
  name: string;
  kind: ProjectKind;
  /** Optional year shown on the kind chip, e.g. "Personal · 2025" */
  year?: number;
  overview: {
    description: string;
    /** Public production URL when the project is live */
    liveUrl?: string;
    repositoryUrl?: string;
  };
  stack: string[];
}

export interface Activity {
  title: string;
  date: string;
  description: string;
  additionalInfo?: string;
  credentialLink?: string;
}

export interface StackCategory {
  title: string;
  items: string[];
}

export interface Language {
  name: string;
  level: string;
}
