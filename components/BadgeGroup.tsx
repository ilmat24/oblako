"use client";

import type { ElementType, ReactNode } from "react";

import { Icon } from "../icons";

/**
 * oblako · BadgeGroup — EXPERIMENT, not exported from the kit (demo only). A pill that announces one thing and can lead somewhere:
 * «39 обновлений», «100+ разделов добавлено · Посмотреть». Not a status and not a counter:
 * for those use Badge. Static unless it has `href` or `onClick` (then the whole pill is the
 * link / button).
 *
 *   <BadgeGroup icon={<Icon name="tasks" />} iconTile>39 обновлений</BadgeGroup>
 *   <BadgeGroup icon={<Icon name="tasks" />} arrow href="/news">39 обновлений</BadgeGroup>
 *   <BadgeGroup split action="Узнать больше" href="/ai">Автоматизация</BadgeGroup>
 *   <BadgeGroup dot action="Посмотреть" onClick={open}>100+ разделов добавлено</BadgeGroup>
 *
 * Parts, left to right: dot or icon (plain, or in a grey circle with `iconTile`), the text,
 * then one of: `action` (a grey inner pill; with `split` — a second half behind a divider
 * with an arrow) or `arrow` (a round arrow tile).
 */
export function BadgeGroup({
  children,
  icon,
  iconTile,
  dot,
  action,
  arrow,
  split,
  size = "m",
  href,
  onClick,
  linkAs: LinkTag = "a",
  className,
}: {
  children: ReactNode;
  /** An icon before the text */
  icon?: ReactNode;
  /** Put the icon in a grey circle */
  iconTile?: boolean;
  /** A small green dot before the text: «something is live / new» */
  dot?: boolean;
  /** The call to action: a grey inner pill, or with `split` the second half of the pill */
  action?: ReactNode;
  /** A round arrow tile at the end: the whole pill leads somewhere */
  arrow?: boolean;
  /** Two halves with a divider: the text, then the action with an arrow */
  split?: boolean;
  size?: "s" | "m";
  href?: string;
  onClick?: () => void;
  /** The link component, e.g. next/link; plain <a> by default */
  linkAs?: ElementType;
  className?: string;
}) {
  const cls = `ob-bgroup ob-bgroup--${size}${split ? " ob-bgroup--split" : ""}${
    href || onClick ? " ob-bgroup--action" : ""
  }${className ? ` ${className}` : ""}`;
  const body = (
    <>
      {dot && <span className="ob-bgroup__dot" aria-hidden="true" />}
      {icon && (
        <span
          className={`ob-bgroup__icon${iconTile ? " ob-bgroup__icon--tile" : ""}`}
          aria-hidden="true"
        >
          {icon}
        </span>
      )}
      <span className="ob-bgroup__text">{children}</span>
      {action != null && (
        <span className="ob-bgroup__action">
          {action}
          {split && <Icon name="arrowRight" />}
        </span>
      )}
      {arrow && (
        <span className="ob-bgroup__arrow" aria-hidden="true">
          <Icon name="external" />
        </span>
      )}
    </>
  );
  if (href) {
    return (
      <LinkTag href={href} className={cls}>
        {body}
      </LinkTag>
    );
  }
  if (onClick) {
    return (
      <button type="button" className={cls} onClick={onClick}>
        {body}
      </button>
    );
  }
  return <span className={cls}>{body}</span>;
}
