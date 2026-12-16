"use client";

import {
  createContext,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
  useContext,
  useId,
  useState,
} from "react";

import { Icon } from "../icons";

/** Inside <List tree>: every row keeps room for the fold arrow, so titles line up */
const TreeContext = createContext(false);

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
 *
 * Subtasks: put ListItems inside a ListItem. The row gets an arrow that folds them;
 * use <List tree> so rows without subtasks line up with the ones that have them.
 *
 *   <List tree label="Задачи">
 *     <ListItem title="Ремонт" meta="1 из 2">
 *       <ListItem title="Купить краску" done />
 *       <ListItem title="Покрасить стену" />
 *     </ListItem>
 *   </List>
 */
export function List({
  label,
  divided,
  tree,
  className,
  children,
}: {
  /** Accessible name of the list */
  label?: string;
  /** Thin lines between rows instead of gaps */
  divided?: boolean;
  /** Rows have subtasks: rows without them keep the arrow's room, titles line up */
  tree?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <TreeContext.Provider value={!!tree}>
      <ul
        className={`ob-list${divided ? " ob-list--divided" : ""}${tree ? " ob-list--tree" : ""}${className ? ` ${className}` : ""}`}
        aria-label={label}
      >
        {children}
      </ul>
    </TreeContext.Provider>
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
  children,
  expanded: expandedProp,
  defaultExpanded = true,
  onExpandedChange,
  toggleLabel = "Подзадачи",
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
  /** Subtasks: more ListItems. The row gets an arrow that folds them */
  children?: ReactNode;
  /** Subtasks shown (controlled); leave out to let the row keep it itself */
  expanded?: boolean;
  /** Subtasks shown at first, when not controlled */
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Accessible name of the arrow; its state is read out by aria-expanded */
  toggleLabel?: string;
} & Omit<HTMLAttributes<HTMLElement>, "title" | "onClick" | "className" | "children">) {
  const tree = useContext(TreeContext);
  const groupId = useId();
  const [expandedOwn, setExpandedOwn] = useState(defaultExpanded);
  const hasKids = children != null && children !== false;
  const expanded = expandedProp ?? expandedOwn;
  const toggle = () => {
    if (expandedProp === undefined) setExpandedOwn(!expanded);
    onExpandedChange?.(!expanded);
  };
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
    <>
      <li
        className={`ob-list-item${action ? " ob-list-item--action" : ""}${current ? " ob-list-item--current" : ""}${done ? " ob-list-item--done" : ""}${disabled ? " ob-list-item--disabled" : ""}${className ? ` ${className}` : ""}`}
      >
        {hasKids ? (
          <button
            type="button"
            className="ob-list-item__toggle"
            aria-label={toggleLabel}
            aria-expanded={expanded}
            aria-controls={groupId}
            onClick={toggle}
          >
            <Icon name="chevronRight" size={16} />
          </button>
        ) : (
          (tree || hasKids) && (
            <span className="ob-list-item__toggle-room" aria-hidden="true" />
          )
        )}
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
      {hasKids && (
        <li className="ob-list-group" hidden={!expanded}>
          <TreeContext.Provider value>
            <ul id={groupId} className="ob-list ob-list--nested">
              {children}
            </ul>
          </TreeContext.Provider>
        </li>
      )}
    </>
  );
}
