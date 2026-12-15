"use client";

import {
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

/**
 * oblako · Tooltip — a short dark hint over an icon button: what it does, a shortcut.
 * Mouse: after 500ms; once one was shown, the next opens at once (for 600ms after).
 * Keyboard focus: at once. Esc hides it. Phones: none — put the words on the screen.
 * Not for anything the user must read: errors, rules, long text.
 *
 *   <Tooltip content="Удалить">
 *     <IconButton variant="danger" label="Удалить"><Icon name="trash" /></IconButton>
 *   </Tooltip>
 */
let lastHidden = 0;
const DELAY = 500;
const WARM = 600;

export function Tooltip({
  content,
  placement = "top",
  children,
}: {
  /** One short line */
  content: ReactNode;
  placement?: "top" | "bottom";
  /** One focusable element (IconButton, Button) */
  children: ReactElement<{ "aria-describedby"?: string }>;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const show = (now: boolean) => {
    window.clearTimeout(timer.current);
    const warm = performance.now() - lastHidden < WARM;
    if (now || warm) {
      setInstant(warm);
      setOpen(true);
    } else {
      setInstant(false);
      timer.current = window.setTimeout(() => setOpen(true), DELAY);
    }
  };
  const hide = () => {
    window.clearTimeout(timer.current);
    setOpen((o) => {
      if (o) lastHidden = performance.now();
      return false;
    });
  };

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && hide();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const child = isValidElement(children)
    ? cloneElement(children, { "aria-describedby": open ? id : undefined })
    : children;

  return (
    <span
      className="ob-tooltip"
      onPointerEnter={(e) => e.pointerType === "mouse" && show(false)}
      onPointerLeave={hide}
      onFocus={(e) => {
        if ((e.target as HTMLElement).matches(":focus-visible")) show(true);
      }}
      onBlur={hide}
      onPointerDown={hide}
    >
      {child}
      {open && (
        <span
          id={id}
          role="tooltip"
          className={`ob-tooltip__bubble ob-tooltip__bubble--${placement}${instant ? " is-instant" : ""}`}
        >
          {content}
        </span>
      )}
    </span>
  );
}
