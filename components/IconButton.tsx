"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";

import { useToolbar } from "./Toolbar";

/**
 * oblako · IconButton — a button with only an icon. `label` is required (screen readers).
 *   tile   — L 48, white tile on the grey page, shadow on hover (header «?»)
 *   ghost  — S 32, no fill, grey; tint on hover (close)
 *   danger — S 32, no fill, grey; red on hover (delete a row)
 *   primary — green, 3D like Button primary: the main «add» inside a white panel
 * shape="round" — a circle: arrows that page through (prev / next) and the round «+».
 * size overrides the variant's own size (tile L 48, ghost/danger S 32, primary M 40).
 */
export type IconButtonVariant = "tile" | "ghost" | "danger" | "primary";

export const ICON_BUTTON_VARIANTS: IconButtonVariant[] = [
  "tile",
  "ghost",
  "danger",
  "primary",
];

export function IconButton({
  variant = "tile",
  shape = "square",
  size: sizeProp,
  label,
  dot,
  children,
  className,
  ...rest
}: {
  variant?: IconButtonVariant;
  shape?: "square" | "round";
  size?: "s" | "m" | "l";
  label: string;
  /** Small green dot in the corner: something new inside */
  dot?: boolean;
  children: ReactNode;
} & ComponentPropsWithRef<"button">) {
  const bar = useToolbar();
  const size = sizeProp ?? bar?.size;
  return (
    <button
      type="button"
      aria-label={label}
      className={`ob-icon-btn ob-icon-btn--${variant}${shape === "round" ? " ob-icon-btn--round" : ""}${size ? ` ob-icon-btn--${size}` : ""}${className ? ` ${className}` : ""}`}
      {...rest}
    >
      {children}
      {dot && <span className="ob-icon-btn__dot" aria-hidden="true" />}
    </button>
  );
}
