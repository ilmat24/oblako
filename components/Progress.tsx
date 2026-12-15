import type { ReactNode } from "react";

/**
 * oblako · Progress — how much of something is done: a bar, a label and «7 из 12».
 * Green while in progress; full → stays green (done is good news, not a warning).
 *
 *   <Progress value={7} max={12} label="Задачи" />
 */
export function Progress({
  value,
  max = 100,
  label,
  valueText,
  size = "m",
  className,
}: {
  value: number;
  max?: number;
  /** Shown on the left above the bar; also the accessible name */
  label?: ReactNode;
  /** Right above the bar; default «7 из 12» (or «58%» when max is 100) */
  valueText?: ReactNode;
  /** s — 4px bar, no text row (inside a card's corner) · m — 8px with the text row */
  size?: "s" | "m";
  className?: string;
}) {
  const share = max > 0 ? Math.min(Math.max(value / max, 0), 1) : 0;
  const shown =
    valueText ?? (max === 100 ? `${Math.round(share * 100)}%` : `${value} из ${max}`);
  return (
    <div
      className={`ob-progress ob-progress--${size}${className ? ` ${className}` : ""}`}
    >
      {size === "m" && (label != null || shown) && (
        <div className="ob-progress__row">
          {label != null && <span className="ob-progress__label">{label}</span>}
          <span className="ob-progress__value">{shown}</span>
        </div>
      )}
      <div
        className="ob-progress__track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={typeof shown === "string" ? shown : undefined}
        aria-label={typeof label === "string" ? label : undefined}
      >
        <div className="ob-progress__fill" style={{ width: `${share * 100}%` }} />
      </div>
    </div>
  );
}
