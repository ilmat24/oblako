"use client";

import type { ElementType, HTMLAttributes, ReactNode } from "react";

/**
 * oblako · List + ListItem — rows of a list: something on the left (checkbox, avatar, icon),
 * a title with a grey second line, something on the right (value, badge, chevron, button).
 *
 * Side slots: the checkbox / icon / time sit on the title's first line (the title is what they
 * mark), so a long wrapping title doesn't leave them floating between lines. An avatar
 * (taller than a line) and a chevron or button (about the whole row) go to the middle:
 * startAlign="center", endAlign="center" (the end's default).
 *
 * The whole row is clickable when it has onClick or href: the title is the real button / link,
 * stretched over the row, so the checkbox or button in the side slots still work on their own.
 *
 *   <List label="Задачи">
 *     <ListItem
 *       start={<Checkbox aria-label="Готово" />}
 *       title="Название"
 *       meta="Подробности · 12 мая"
 *       end={<Icon name="chevronRight" />}
 *       onClick={open}
 *     />
 *   </List>
 */
export function List({
  label,
  divided,
  className,
  children,
}: {
  /** Accessible name of the list */
  label?: string;
  /** Thin lines between rows instead of gaps */
  divided?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <ul
      className={`ob-list${divided ? " ob-list--divided" : ""}${className ? ` ${className}` : ""}`}
      aria-label={label}
    >
      {children}
    </ul>
  );
}

export function ListItem({
  start,
  title,
  meta,
  end,
  startAlign = "title",
  endAlign = "center",
  onClick,
  href,
  linkAs: LinkTag = "a",
  current,
  done,
  disabled,
  className,
  ...rest
}: {
  /** Left slot: Checkbox, Avatar, an icon */
  start?: ReactNode;
  title: ReactNode;
  /** Grey second line; one line, cut with … */
  meta?: ReactNode;
  /** Right slot: a value, Badge, a chevron, an IconButton */
  end?: ReactNode;
  /** title: on the title's first line (checkbox, icon); center: the row's middle (avatar) */
  startAlign?: "title" | "center";
  /** center: the row's middle (chevron, button); title: on the first line (time, number) */
  endAlign?: "title" | "center";
  /** Makes the whole row a button */
  onClick?: () => void;
  /** Makes the whole row a link */
  href?: string;
  /** The link component, e.g. next/link; plain <a> by default */
  linkAs?: ElementType;
  /** The open / chosen row (aria-current) */
  current?: boolean;
  /** Finished (a ticked task): the title is struck through and goes grey */
  done?: boolean;
  disabled?: boolean;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, "title" | "onClick" | "className">) {
  const action = !!(onClick || href) && !disabled;
  const body = (
    <>
      <span className="ob-list-item__title">{title}</span>
      {meta != null && <span className="ob-list-item__meta">{meta}</span>}
    </>
  );
  const mainProps = {
    ...rest,
    className: "ob-list-item__main",
    "aria-current": current ? ("true" as const) : undefined,
  };
  return (
    <li
      className={`ob-list-item${action ? " ob-list-item--action" : ""}${current ? " ob-list-item--current" : ""}${done ? " ob-list-item--done" : ""}${disabled ? " ob-list-item--disabled" : ""}${className ? ` ${className}` : ""}`}
    >
      {start != null && (
        <span
          className={`ob-list-item__start${startAlign === "center" ? " ob-list-item__start--center" : ""}`}
        >
          {start}
        </span>
      )}
      {href && !disabled ? (
        <LinkTag href={href} {...mainProps}>
          {body}
        </LinkTag>
      ) : onClick ? (
        <button type="button" disabled={disabled} onClick={onClick} {...mainProps}>
          {body}
        </button>
      ) : (
        <div {...mainProps}>{body}</div>
      )}
      {end != null && (
        <span
          className={`ob-list-item__end${endAlign === "center" ? " ob-list-item__end--center" : ""}`}
        >
          {end}
        </span>
      )}
    </li>
  );
}
