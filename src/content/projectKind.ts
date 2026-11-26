import type { ProjectKind } from "../types/cv";

const labels: Record<ProjectKind, string> = {
  personal: "Personal",
  client: "Client",
};

export function formatProjectKindLabel(
  kind: ProjectKind,
  year?: number,
): string {
  const label = labels[kind];
  return year == null ? label : `${label} · ${year}`;
}
