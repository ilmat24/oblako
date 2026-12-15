"use client";

import type { ElementType, HTMLAttributes, ReactNode } from "react";

/**
 * oblako · Card — a white plate that holds one thing: a project, a task group, a setting.
 * Optional head (title, grey meta, something on the right) and a body.
 *
 * Clickable when it has onClick or href: the title is the real button / link stretched
 * over the card (like ListItem), so buttons inside the card still work on their own.
 *
 *   <Card title="Проект" meta="12 задач" end={<Badge variant="success">В работе</Badge>}>
 *     <Progress value={7} max={12} label="Выполнено" />
 *   </Card>
 */
export function Card({
  title,
  meta,
  end,
  padding = "m",
  tone = "surface",
  onClick,
  href,
  linkAs: LinkTag = "a",
  className,
  children,
  ...rest
}: {
  title?: ReactNode;
  /** Grey line under the title */
  meta?: ReactNode;
  /** Right of the title: Badge, IconButton, a number */
  end?: ReactNode;
  /** m — 16 (lists of cards), l — 24 (a single card on a page) */
  padding?: "m" | "l";
  /** surface — white on the grey page; muted — grey plate on a white panel */
  tone?: "surface" | "muted";
  /** The whole card is a button */
  onClick?: () => void;
  /** The whole card is a link */
  href?: string;
  /** Link component, e.g. next/link */
  linkAs?: ElementType;
  className?: string;
  children?: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, "title" | "onClick" | "className">) {
  const action = !!(onClick || href);
  const titleEl =
    title == null ? null : href ? (
      <LinkTag href={href} className="ob-card__title ob-card__hit">
        {title}
      </LinkTag>
    ) : onClick ? (
      <button type="button" className="ob-card__title ob-card__hit" onClick={onClick}>
        {title}
      </button>
    ) : (
      <div className="ob-card__title">{title}</div>
    );
  return (
    <section
      {...rest}
      className={`ob-card ob-card--${padding} ob-card--${tone}${action ? " ob-card--action" : ""}${className ? ` ${className}` : ""}`}
    >
      {(title != null || end != null) && (
        <div className="ob-card__head">
          <div className="ob-card__heading">
            {titleEl}
            {meta != null && <div className="ob-card__meta">{meta}</div>}
          </div>
          {end != null && <div className="ob-card__end">{end}</div>}
        </div>
      )}
      {children != null && <div className="ob-card__body">{children}</div>}
    </section>
  );
}
