import { useId, useRef, useState } from "react";
import type { Project } from "../../types/cv";
import type React from "react";
import clsx from "clsx";
import { TagList } from "../ui/TagList";
import { formatProjectKindLabel } from "../../content/projectKind";

type Tab = "overview" | "stack";

const TABS: Tab[] = ["overview", "stack"];

export const ProjectItem: React.FC<Project> = ({
  name,
  kind,
  year,
  overview,
  stack,
}) => {
  const [currentTab, setCurrentTab] = useState<Tab>("overview");
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = (index: number) => {
    const next = TABS[index];
    setCurrentTab(next);
    tabRefs.current[index]?.focus();
  };

  const onTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % TABS.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index - 1 + TABS.length) % TABS.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = TABS.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    focusTab(nextIndex);
  };

  return (
    <article className="flex h-full w-full flex-col gap-3 border border-line bg-ground px-4 py-4">
      <header className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 font-display text-body font-semibold tracking-tight text-ink">
          {name}
        </h3>
        <p className="shrink-0 pt-1 font-mono text-meta font-semibold uppercase tracking-[0.08em] text-accent">
          {formatProjectKindLabel(kind, year)}
        </p>
      </header>

      <div
        className="flex gap-4 border-b border-line pb-2"
        role="tablist"
        aria-label={`${name} details`}
        aria-orientation="horizontal"
      >
        {TABS.map((tab, index) => {
          const isActive = currentTab === tab;
          const tabId = `${baseId}-${tab}-tab`;
          const panelId = `${baseId}-${tab}-panel`;
          return (
            <button
              key={tab}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={panelId}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setCurrentTab(tab)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              className={clsx(
                "cursor-pointer pb-1 text-body-sm capitalize transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                isActive
                  ? "font-semibold text-accent underline decoration-accent decoration-2 underline-offset-8"
                  : "text-ink-muted hover:text-ink",
              )}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-overview-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-overview-tab`}
        className={clsx(
          currentTab === "overview" ? "flex flex-1 flex-col" : "hidden",
        )}
      >
        <p className="flex-1 text-body-sm text-ink-secondary">
          {overview.description}
        </p>
        {overview.liveUrl || overview.repositoryUrl ? (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {overview.liveUrl ? (
              <a
                href={overview.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-body-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Live
                <span className="sr-only"> for {name} (opens in a new tab)</span>
              </a>
            ) : null}
            {overview.repositoryUrl ? (
              <a
                href={overview.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-body-sm font-semibold text-ink-secondary underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Repository
                <span className="sr-only"> for {name} (opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>

      <div
        id={`${baseId}-stack-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-stack-tab`}
        className={clsx(currentTab === "stack" ? "flex flex-1" : "hidden")}
      >
        <TagList items={stack} label={`${name} stack`} />
      </div>
    </article>
  );
};
