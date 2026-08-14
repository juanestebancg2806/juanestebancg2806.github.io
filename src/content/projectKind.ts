import type { ProjectKind } from "../types/cv";

interface ProjectKindMeta {
  label: string;
  textColor: string;
  backgroundColor: string;
  borderColor: string;
}

export const projectKindMeta: Record<ProjectKind, ProjectKindMeta> = {
  personal: {
    label: "Personal",
    textColor: "text-rose-text",
    backgroundColor: "bg-rose-fill",
    borderColor: "border-rose-border",
  },
  client: {
    label: "Client",
    textColor: "text-blue-text",
    backgroundColor: "bg-blue-fill",
    borderColor: "border-blue-border",
  },
};

export function formatProjectKindLabel(
  kind: ProjectKind,
  year?: number,
): string {
  const { label } = projectKindMeta[kind];
  return year == null ? label : `${label} · ${year}`;
}
