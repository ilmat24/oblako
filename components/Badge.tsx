import type { ReactNode } from "react";

/**
 * oblako · Badge — small pill label or counter.
 *   accent  — green, «Новое» (help news)
 *   count   — small green counter inside a button (column filter)
 *   neutral — grey counter (stats kind, at rest)
 *   dark    — dark counter (stats kind, selected)
 *   plain   — just a grey number, no plate: how many, next to a section title («Сегодня 5»)
 *   tag     — what it belongs to, on a quiet grey plate: project, category. Not a status
 *             (looks like status muted, but muted means «paused / archived»)
 * Status (a word on a soft plate, the meaning is in the word, colour only helps):
 *   success — done, active · warning — waiting, at risk · danger — failed, overdue
 *   info    — planned, new · muted — paused, archived, draft
 */
export type BadgeVariant =
  | "accent"
  | "count"
  | "neutral"
  | "dark"
  | "plain"
  | "tag"
  | BadgeStatus;

export type BadgeStatus = "success" | "warning" | "danger" | "info" | "muted";

export const BADGE_VARIANTS: BadgeVariant[] = [
  "accent",
  "count",
  "neutral",
  "dark",
  "plain",
  "tag",
];

export const BADGE_STATUSES: BadgeStatus[] = [
  "success",
  "warning",
  "danger",
  "info",
  "muted",
];

export function Badge({
  variant: variantProp,
  status,
  children,
  className,
}: {
  variant?: BadgeVariant;
  /** A status word on a soft plate: success · warning · danger · info · muted. Same as variant. */
  status?: BadgeStatus;
  children: ReactNode;
  className?: string;
}) {
  const variant = status ?? variantProp ?? "accent";
  return (
    <span
      className={`ob-badge ob-badge--${variant}${className ? ` ${className}` : ""}`}
    >
      {children}
    </span>
  );
}
