import { clsx } from "clsx";
import type { CSSProperties } from "react";

interface ChipProps {
  label: string;
  textColor: string;
  backgroundColor: string;
  borderColor: string;
  style?: CSSProperties;
}

export function Chip({
  label,
  textColor,
  backgroundColor,
  borderColor,
  style,
}: ChipProps) {
  return (
    <span
      className={clsx(
        "rounded-sm border border-solid px-2 py-1 font-mono text-caption font-medium",
        textColor,
        backgroundColor,
        borderColor,
      )}
      style={style}
    >
      {label}
    </span>
  );
}
