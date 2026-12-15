import type { ReactNode } from "react";

/**
 * oblako · Badge — small pill label or counter.
 *   accent  — green, «Новое» (help news)
 *   count   — small green counter inside a button (column filter)
 *   neutral — grey counter (stats kind, at rest)
 *   dark    — dark counter (stats kind, selected)
 * Status (a word on a soft plate, the meaning is in the word, colour only helps):
 *   success — done, active · warning — waiting, at risk · danger — failed, overdue
 *   info    — planned, new · muted — paused, archived, draft
 */
export type BadgeVariant = "accent" | "count" | "neutral" | "dark" | BadgeStatus;

export type BadgeStatus = "success" | "warning" | "danger" | "info" | "muted";

export const BADGE_VARIANTS: BadgeVariant[] = ["accent", "count", "neutral", "dark"];

export const BADGE_STATUSES: BadgeStatus[] = [
  "success",
  "warning",
  "danger",
  "info",
  "muted",
];

export function Badge({
  variant = "accent",
  children,
  className,
}: {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`ob-badge ob-badge--${variant}${className ? ` ${className}` : ""}`}
    >
      {children}
    </span>
  );
}
