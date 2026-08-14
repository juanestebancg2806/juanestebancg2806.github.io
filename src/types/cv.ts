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
  sheetTitle: string;
  color: string;
}
