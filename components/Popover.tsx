"use client";

import {
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

/**
 * oblako · Popover — a white panel that opens under its trigger.
 * Closes on a click outside and on Esc (focus goes back to the trigger); on open the
 * first focusable thing inside (or the one marked data-autofocus) gets focus.
 * Same panel as the site's account menu and column filter.
 *
 *   <Popover trigger={(p) => <Button {...p}>Фильтр</Button>}>…</Popover>
 */
export function Popover({
  trigger,
  align = "start",
  width,
  open: openProp,
  onOpenChange,
  className,
  panelClassName,
  role = "dialog",
  label,
  children,
}: {
  /** Render the trigger and spread the props onto it (ref, aria-*, onClick) */
  trigger: (props: PopoverTriggerProps) => ReactNode;
  /** Which edge of the trigger the panel lines up with; flips if there's no room */
  align?: "start" | "end";
  /** Panel width, px; by default it fits the content (240–320) */
  width?: number;
  /** Controlled mode; leave out to let the popover keep its own state */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  panelClassName?: string;
  /** dialog for panels with controls, menu when used by <Menu> */
  role?: "dialog" | "menu";
  /** Accessible name of the panel */
  label?: string;
  children: ReactNode | ((close: () => void) => ReactNode);
}) {
  const [own, setOwn] = useState(false);
  const open = openProp ?? own;
  const setOpen = useCallback(
    (v: boolean) => {
      if (openProp === undefined) setOwn(v);
      onOpenChange?.(v);
    },
    [openProp, onOpenChange],
  );
  const root = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  const close = useCallback(() => setOpen(false), [setOpen]);
  // Flip to the other edge when the asked one would leave the screen (set on the DOM
  // before paint, so there's no frame on the wrong side)
  useLayoutEffect(() => {
    const p = panel.current;
    const r = root.current?.getBoundingClientRect();
    if (!open || !p || !r) return;
    const w = p.offsetWidth;
    const fitsEnd = r.right - w >= 8;
    const fitsStart = r.left + w <= window.innerWidth - 8;
    const side =
      align === "end"
        ? fitsEnd || !fitsStart
          ? "end"
          : "start"
        : fitsStart || !fitsEnd
          ? "start"
          : "end";
    p.classList.toggle("ob-popover__panel--start", side === "start");
    p.classList.toggle("ob-popover__panel--end", side === "end");
  }, [open, align]);

  useDismiss(
    open,
    root,
    () => {
      setOpen(false);
      triggerRef.current?.focus();
    },
    close,
  );

  useEffect(() => {
    if (!open) return;
    const p = panel.current;
    // skip things hidden at this screen width (display: none)
    const first =
      p?.querySelector<HTMLElement>("[data-autofocus]") ??
      [...(p?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])].find(
        (el) => el.offsetParent !== null,
      );
    first?.focus();
  }, [open]);

  return (
    <div ref={root} className={`ob-popover${className ? ` ${className}` : ""}`}>
      {trigger({
        ref: triggerRef as RefObject<never>,
        "aria-expanded": open,
        "aria-haspopup": role,
        "aria-controls": open ? id : undefined,
        onClick: () => setOpen(!open),
      })}
      {open && (
        <div
          ref={panel}
          id={id}
          role={role}
          aria-label={label}
          className={`ob-popover__panel ob-popover__panel--${align}${panelClassName ? ` ${panelClassName}` : ""}`}
          style={width ? { width } : undefined}
        >
          {typeof children === "function" ? children(close) : children}
        </div>
      )}
    </div>
  );
}

export interface PopoverTriggerProps {
  ref: RefObject<never>;
  "aria-expanded": boolean;
  "aria-haspopup": "dialog" | "menu";
  "aria-controls": string | undefined;
  onClick: () => void;
}

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

/** Outside click closes quietly, Esc closes and returns focus */
function useDismiss(
  open: boolean,
  root: RefObject<HTMLElement | null>,
  onEsc: () => void,
  onAway: () => void,
) {
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) onAway();
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onEsc();
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open, root, onEsc, onAway]);
}
