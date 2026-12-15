import type { InputHTMLAttributes, ReactNode } from "react";

/**
 * oblako · Checkbox — a row with a light checkbox, label and an optional count on the right.
 * Without `label` it's just the 18px box (task lists): then give `aria-label`.
 * Same as the column filter's `.col-filter__item`: 18px box, radius 5, pale green when checked.
 */
export function Checkbox({
  label,
  sub,
  className,
  ...input
}: {
  /** Leave out for a bare box; aria-label is then required */
  label?: ReactNode;
  /** Small grey text on the right, e.g. how many rows */
  sub?: ReactNode;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  return (
    <label
      className={`ob-check${label == null ? " ob-check--bare" : ""}${className ? ` ${className}` : ""}`}
    >
      <input type="checkbox" {...input} />
      {label != null && <span className="ob-check__label">{label}</span>}
      {sub !== undefined && <span className="ob-check__sub">{sub}</span>}
    </label>
  );
}
