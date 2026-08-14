import { useState } from "react";
import type { Project } from "../../types/cv";
import type React from "react";
import clsx from "clsx";
import { Chip } from "../ui/Chip";
import {
  formatProjectKindLabel,
  projectKindMeta,
} from "../../content/projectKind";

type Tab = "overview" | "stack";

export const ProjectItem: React.FC<Project> = ({
  name,
  kind,
  year,
  overview,
  stack,
}) => {
  const [currentTab, setCurrentTab] = useState<Tab>("overview");
  const kindMeta = projectKindMeta[kind];

  return (
    <article className="flex h-full w-full flex-col gap-3 rounded-md border border-line border-l-4 border-l-rose-text bg-ground-raised px-4 py-4">
      <header className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 font-display text-body font-bold text-ink">
          {name}
        </h3>
        <div className="shrink-0">
          <Chip
            label={formatProjectKindLabel(kind, year)}
            textColor={kindMeta.textColor}
            backgroundColor={kindMeta.backgroundColor}
            borderColor={kindMeta.borderColor}
          />
        </div>
      </header>

      <div
        className="flex gap-4 border-b border-line pb-2"
        role="tablist"
        aria-label={`${name} details`}
      >
        {(["overview", "stack"] as const).map((tab) => {
          const isActive = currentTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setCurrentTab(tab)}
              className={clsx(
                "font-mono text-meta tracking-wide capitalize cursor-pointer pb-1 transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-text",
                isActive
                  ? "text-ink underline decoration-rose-text decoration-2 underline-offset-8"
                  : "text-ink-muted hover:text-ink",
              )}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {currentTab === "overview" ? (
        <div className="flex flex-1 flex-col" role="tabpanel">
          <p className="flex-1 text-body text-ink-secondary">
            {overview.description}
          </p>
          {overview.liveUrl || overview.repositoryUrl ? (
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              {overview.liveUrl ? (
                <a
                  href={overview.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit text-body-sm font-semibold text-ink-secondary underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                >
                  Live site
                </a>
              ) : null}
              {overview.repositoryUrl ? (
                <a
                  href={overview.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit text-body-sm font-semibold text-ink-secondary underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                >
                  Repository
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : (
        <div
          className="flex flex-1 flex-wrap content-start gap-1.5"
          role="tabpanel"
        >
          {stack.map((item) => (
            <Chip
              key={item}
              label={item}
              textColor="text-rose-text"
              backgroundColor="bg-rose-fill"
              borderColor="border-rose-border"
            />
          ))}
        </div>
      )}
    </article>
  );
};
