"use client";

import { type InputHTMLAttributes, useRef } from "react";

import { Icon } from "../icons";
import { CLOSE_ICON } from "./GlassModal";

export const LOUPE = <Icon name="search" />;

/**
 * oblako · Search — one search field instead of two. Always starts with a loupe.
 *   plain  — white (stats filter row, `.stats__search`)
 *   subtle — light grey (inside popovers, `.col-filter__search`)
 * size: M 40 (popovers, phones) or L 48 (a page's filter row, same as the fields).
 * The loupe is 16 in M and 20 in L; its line stays 1.5px at both sizes.
 * With `onClear` a «×» shows while there is text; it empties the field and keeps focus.
 */
export function Search({
  variant = "plain",
  size = "m",
  className,
  onClear,
  clearLabel = "Очистить",
  ...input
}: {
  variant?: "plain" | "subtle";
  size?: "m" | "l";
  /** Shows a «×» while the field has text */
  onClear?: () => void;
  clearLabel?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "size">) {
  const field = useRef<HTMLInputElement>(null);
  const filled = input.value != null && String(input.value) !== "";
  return (
    <label
      className={`ob-search ob-search--${variant}${size === "l" ? " ob-search--l" : ""}${className ? ` ${className}` : ""}`}
    >
      {LOUPE}
      <input ref={field} type="search" {...input} />
      {onClear && filled && (
        <button
          type="button"
          className="ob-search__clear"
          aria-label={clearLabel}
          onClick={() => {
            onClear();
            field.current?.focus();
          }}
        >
          {CLOSE_ICON}
        </button>
      )}
    </label>
  );
}
