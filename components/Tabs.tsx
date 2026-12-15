"use client";

import type { ReactNode } from "react";

/**
 * oblako · Tabs — switch what a panel shows. Underline in the accent colour under the selected tab.
 * Same as the help panel's `.help__tab`.
 */
export function Tabs<T extends string>({
  label,
  value,
  options,
  onChange,
  wide,
  className,
}: {
  label: string;
  value: T;
  options: { value: T; label: ReactNode; icon?: ReactNode }[];
  onChange: (v: T) => void;
  /** Tabs share the width equally */
  wide?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`ob-tabs${wide ? " ob-tabs--wide" : ""}${className ? ` ${className}` : ""}`}
      role="tablist"
      aria-label={label}
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={o.value === value}
          className="ob-tabs__tab"
          onClick={() => onChange(o.value)}
        >
          {o.icon && <span className="ob-tabs__icon">{o.icon}</span>}
          {o.label}
        </button>
      ))}
    </div>
  );
}
