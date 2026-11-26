import { useEffect, useId, useState } from "react";
import type { Project } from "../../types/cv";
import { ProjectItem } from "./ProjectItem";

interface ProjectsGalleryProps {
  projects: Project[];
}

function ArrowIcon({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="size-4"
    >
      {direction === "prev" ? (
        <path
          d="M12.5 4.5 7 10l5.5 5.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M7.5 4.5 13 10l-5.5 5.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export function ProjectsGallery({ projects }: ProjectsGalleryProps) {
  const labelId = useId();
  const [index, setIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const total = projects.length;
  const current = projects[index];

  const goTo = (nextIndex: number) => {
    if (total === 0) return;
    setIndex((nextIndex + total) % total);
  };

  if (isDesktop === null) {
    return (
      <div
        className="min-h-56 border border-dashed border-line bg-ground"
        aria-hidden="true"
      />
    );
  }

  if (isDesktop) {
    return (
      <div className="grid grid-cols-2 gap-[var(--spacing-block)] *:min-w-0 *:w-full">
        {projects.map((project) => (
          <ProjectItem key={project.name} {...project} />
        ))}
      </div>
    );
  }

  if (!current) return null;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <p
          id={labelId}
          className="text-body-sm text-ink-muted"
        >
          {index + 1} / {total}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            className="inline-flex size-10 items-center justify-center border border-line-strong text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Previous project"
            aria-controls="projects-carousel-panel"
          >
            <ArrowIcon direction="prev" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            className="inline-flex size-10 items-center justify-center border border-line-strong bg-accent text-ground-raised transition-colors hover:bg-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Next project"
            aria-controls="projects-carousel-panel"
          >
            <ArrowIcon direction="next" />
          </button>
        </div>
      </div>

      <div
        id="projects-carousel-panel"
        role="group"
        aria-roledescription="carousel"
        aria-labelledby={labelId}
        className="min-w-0"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(index - 1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(index + 1);
          }
        }}
      >
        <ProjectItem key={current.name} {...current} />
      </div>

      <div className="flex justify-center gap-1.5" aria-hidden="true">
        {projects.map((project, i) => (
          <button
            key={project.name}
            type="button"
            onClick={() => setIndex(i)}
            className={
              i === index
                ? "h-1.5 w-5 bg-accent"
                : "size-1.5 bg-line-strong"
            }
            aria-label={`Go to project ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
