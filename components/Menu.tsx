"use client";

import {
  createContext,
  type ElementType,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  useContext,
} from "react";

import { Icon } from "../icons";
import { Popover, type PopoverTriggerProps } from "./Popover";

/**
 * oblako · Menu (dropdown) — a list of actions under a button. Built on Popover, looks like
 * the site's account menu: rows 14px, a grey leading icon, a check on the chosen option.
 * ↑ ↓ Home End move between items, Esc closes, choosing an item closes the menu.
 *
 *   <Menu label="Действия" trigger={(p) => <IconButton {...p} label="Ещё">…</IconButton>}>
 *     <MenuItem icon={<Icon name="edit" size={20} />} onSelect={edit}>Изменить</MenuItem>
 *     <MenuSeparator />
 *     <MenuItem onSelect={remove} danger>Удалить</MenuItem>
 *   </Menu>
 *
 * A submenu in place (language list): keep the menu open with `keepOpen` and swap the children.
 */
export function Menu({
  trigger,
  label,
  align = "end",
  width,
  open,
  onOpenChange,
  className,
  panelClassName,
  children,
}: {
  trigger: (props: PopoverTriggerProps) => ReactNode;
  /** Accessible name of the list */
  label: string;
  align?: "start" | "end";
  /** px; the site's account menu is 288 */
  width?: number;
  /** Controlled mode, as in Popover */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  panelClassName?: string;
  children: ReactNode;
}) {
  return (
    <Popover
      trigger={trigger}
      align={align}
      width={width}
      open={open}
      onOpenChange={onOpenChange}
      className={className}
      panelClassName={panelClassName}
      role="menu"
      label={label}
    >
      {(close) => (
        <CloseCtx.Provider value={close}>
          <div className="ob-menu" onKeyDown={moveFocus}>
            {children}
          </div>
        </CloseCtx.Provider>
      )}
    </Popover>
  );
}

const CloseCtx = createContext<() => void>(() => {});

export function MenuItem({
  icon,
  end,
  shortcut,
  checked,
  danger,
  href,
  linkAs: LinkTag = "a",
  keepOpen,
  onSelect,
  className,
  children,
  ...rest
}: {
  /** Leading icon, 20, goes grey */
  icon?: ReactNode;
  /** Right side: a value, a chevron to a submenu */
  end?: ReactNode;
  /** Hotkey hint on the right, grey: "⌘E". Text only, the key itself is yours to bind */
  shortcut?: string;
  /** Makes it a choice (menuitemradio) and shows a check when true */
  checked?: boolean;
  danger?: boolean;
  /** Renders a link instead of a button */
  href?: string;
  /** The link component, e.g. the framework's own (next/link); plain <a> by default */
  linkAs?: ElementType;
  /** Don't close on choose: opens a submenu in place */
  keepOpen?: boolean;
  /** Called on choose; the menu closes after it */
  onSelect?: () => void;
  className?: string;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, "onSelect" | "children" | "className">) {
  const close = useContext(CloseCtx);
  const radio = checked !== undefined;
  const props = {
    ...rest,
    role: radio ? "menuitemradio" : "menuitem",
    "aria-checked": radio ? checked : undefined,
    className: `ob-menu__item${danger ? " ob-menu__item--danger" : ""}${className ? ` ${className}` : ""}`,
    onClick: () => {
      onSelect?.();
      if (!keepOpen) close();
    },
  };
  const body = (
    <>
      <span className="ob-menu__main">
        {icon && <span className="ob-menu__icon">{icon}</span>}
        {children}
      </span>
      {(end || checked || shortcut) && (
        <span className="ob-menu__end">
          {shortcut && <kbd className="ob-menu__kbd">{shortcut}</kbd>}
          {end}
          {checked && <Icon name="check" className="ob-menu__check" />}
        </span>
      )}
    </>
  );
  return href ? (
    <LinkTag href={href} {...props}>
      {body}
    </LinkTag>
  ) : (
    <button type="button" {...props}>
      {body}
    </button>
  );
}

export function MenuSeparator() {
  return <div className="ob-menu__sep" role="separator" />;
}

/** Non-interactive block on top: who is signed in, a group title */
export function MenuHeader({ children }: { children: ReactNode }) {
  return <div className="ob-menu__header">{children}</div>;
}

/** A titled block: bold title, optional hotkey hint on the right, then rows or a MenuIconRow */
export function MenuSection({
  title,
  shortcut,
  children,
}: {
  title: string;
  shortcut?: string;
  children: ReactNode;
}) {
  return (
    <div className="ob-menu__section" role="group" aria-label={title}>
      <div className="ob-menu__title">
        <span>{title}</span>
        {shortcut && <kbd className="ob-menu__kbd">{shortcut}</kbd>}
      </div>
      {children}
    </div>
  );
}

/** A row of icon-only choices (due date, priority). Fill it with MenuIconItem */
export function MenuIconRow({ children }: { children: ReactNode }) {
  return <div className="ob-menu__icons">{children}</div>;
}

/** One icon choice. `label` is the name for screen readers and the tooltip */
export function MenuIconItem({
  icon,
  label,
  checked,
  keepOpen,
  onSelect,
}: {
  icon: ReactNode;
  label: string;
  /** Marks the current choice with a frame */
  checked?: boolean;
  keepOpen?: boolean;
  onSelect?: () => void;
}) {
  const close = useContext(CloseCtx);
  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={!!checked}
      aria-label={label}
      title={label}
      className="ob-menu__icon-item"
      onClick={() => {
        onSelect?.();
        if (!keepOpen) close();
      }}
    >
      {icon}
    </button>
  );
}

function moveFocus(e: KeyboardEvent<HTMLDivElement>) {
  const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
  if (!keys.includes(e.key)) return;
  const items = [
    ...e.currentTarget.querySelectorAll<HTMLElement>('[role^="menuitem"]'),
  ].filter((el) => el.offsetParent !== null);
  if (!items.length) return;
  e.preventDefault();
  const i = items.indexOf(document.activeElement as HTMLElement);
  const next =
    e.key === "Home"
      ? 0
      : e.key === "End"
        ? items.length - 1
        : (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
  items[next].focus();
}
