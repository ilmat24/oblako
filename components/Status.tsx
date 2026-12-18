import type { ReactNode } from "react";

import { Badge, type BadgeStatus } from "./Badge";

/**
 * oblako · Status — a word about something important: a state, a workflow step, a priority,
 * a right, a promo («Новое»). Colour helps, the word carries the meaning (never colour alone).
 * Louder than Tag: if the label only sorts things (a project, a category), use Tag; if it is a
 * number, use Badge. Not interactive (a status that opens a menu is a different component).
 *   success — done, active · warning — waiting, at risk · danger — failed, overdue
 *   info — planned, new · muted — paused, archived, draft · accent — «Новое», a promo
 * Sentence case, short: past 200px the text is cut with … and the full text is in `title`.
 *
 *   <Status tone="success">Опубликован</Status>
 */
export type StatusTone = BadgeStatus | "accent";

export const STATUS_TONES: StatusTone[] = [
  "success",
  "warning",
  "danger",
  "info",
  "muted",
  "accent",
];

export function Status({
  tone = "muted",
  icon,
  children,
  className,
}: {
  tone?: StatusTone;
  /** A 16px icon with a well-known meaning (done, waiting) before the text */
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const cls = `ob-status${className ? ` ${className}` : ""}`;
  const title = typeof children === "string" ? children : undefined;
  const body = (
    <>
      {icon && (
        <span className="ob-status__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="ob-status__label">{children}</span>
    </>
  );
  return tone === "accent" ? (
    <Badge variant="accent" className={cls} title={title}>
      {body}
    </Badge>
  ) : (
    <Badge status={tone} className={cls} title={title}>
      {body}
    </Badge>
  );
}
