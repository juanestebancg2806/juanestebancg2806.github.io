import { clsx } from "clsx";

interface TagListProps {
  items: string[];
  label?: string;
  className?: string;
}

/** Plain middot-separated tags — no pill chrome. */
export function TagList({ items, label, className }: TagListProps) {
  if (items.length === 0) return null;

  return (
    <p
      className={clsx("text-body-sm leading-relaxed text-ink-muted", className)}
      aria-label={label}
    >
      {items.map((item, index) => (
        <span key={`${item}-${index}`}>
          {index > 0 ? (
            <span className="text-line-strong" aria-hidden="true">
              {" "}
              ·{" "}
            </span>
          ) : null}
          <span className="text-ink-secondary">{item}</span>
        </span>
      ))}
    </p>
  );
}
