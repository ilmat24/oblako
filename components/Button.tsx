"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";

import { kitWarn, useToolbar } from "./Toolbar";

/**
 * oblako · Button. Size is a full preset from tokens (height, text, radius, padding): L 48 · M 40 · S 32.
 * For a link that looks like a button use `buttonClass()` on the link.
 *
 * Pick by how important the action is; the look follows from it:
 *   primary   — the main action, one per screen        → 3D, green
 *   secondary — the second action next to it           → 3D, white with a border
 *   tertiary  — back, reset, cancel, open              → flat tile: white on grey, grey on white
 *   danger    — can't be undone                        → flat, red
 * size: L 48 · M 40 · S 32
 */
export type ButtonVariant = "primary" | "secondary" | "tertiary" | "danger";
export type ButtonSize = "l" | "m" | "s";

export const BUTTON_VARIANTS: ButtonVariant[] = [
  "primary",
  "secondary",
  "tertiary",
  "danger",
];

/** Classes of a button, for links and other elements that should look like one. */
export function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "l",
) {
  return `ob-btn ob-btn--${variant} ob-btn--${size}`;
}

export function Button({
  variant = "primary",
  size: sizeProp,
  icon,
  children,
  className,
  ...rest
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  children: ReactNode;
} & ComponentPropsWithRef<"button">) {
  const bar = useToolbar();
  const size = sizeProp ?? bar?.size ?? "l";
  if (bar?.surface === "page" && (variant === "primary" || variant === "secondary")) {
    kitWarn(
      `Button ${variant} on the grey page (Toolbar surface="page"): 3D buttons only inside a white container. Use variant="tertiary".`,
    );
  }
  const cls = `${buttonClass(variant, size)}${className ? ` ${className}` : ""}`;
  return (
    <button type="button" className={cls} {...rest}>
      {icon && (
        <span className="ob-btn__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </button>
  );
}
