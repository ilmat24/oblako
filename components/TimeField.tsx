"use client";

import {
  type InputHTMLAttributes,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { Icon } from "../icons";
import { useFinePointer } from "./DateField";
import { Field, Frame } from "./Field";

/**
 * oblako · TimeField — a time of day, 24-hour «09:30». The pair of DateField.
 *
 * Computer: type it («930», «9:30», «9.30», «9») or click anywhere in the field for a list
 * every `step` minutes, scrolled to the value; ↑ ↓ move, Enter picks, Esc closes.
 * Phone: the system time wheel, opened by a tap anywhere in the field.
 * Value: "HH:MM" or "" (no time).
 *
 *   <TimeField label="Время" value={time} onChange={setTime} step={15} />
 */
export type TimeString = string;

export interface TimeMessages {
  /** «Введите время в виде чч:мм» */
  invalid: string;
  placeholder: string;
  open: string;
}

export const TIME_MESSAGES_RU: TimeMessages = {
  invalid: "Введите время в виде чч:мм",
  placeholder: "чч:мм",
  open: "Выбрать время",
};

const pad = (n: number) => String(n).padStart(2, "0");

/** «930», «9:30», «9.30», «09 30», «9» → "09:30" / "09:00"; anything else → "" */
export function parseTime(text: string): TimeString {
  const t = text.trim();
  if (!t) return "";
  let h: number;
  let m: number;
  const parts = t.split(/[:.\s-]+/);
  if (parts.length === 2) {
    h = Number(parts[0]);
    m = Number(parts[1]);
  } else if (/^\d{1,2}$/.test(t)) {
    h = Number(t);
    m = 0;
  } else if (/^\d{3,4}$/.test(t)) {
    h = Number(t.slice(0, -2));
    m = Number(t.slice(-2));
  } else return "";
  if (
    !Number.isInteger(h) ||
    !Number.isInteger(m) ||
    h > 23 ||
    m > 59 ||
    h < 0 ||
    m < 0
  )
    return "";
  return `${pad(h)}:${pad(m)}`;
}

const toMin = (t: TimeString) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

/** Times from min to max every step minutes */
export function timeSlots(step = 30, min = "00:00", max = "23:59"): TimeString[] {
  const out: TimeString[] = [];
  for (let m = toMin(min); m <= toMin(max); m += step)
    out.push(`${pad(Math.floor(m / 60))}:${pad(m % 60)}`);
  return out;
}

export type TimeFieldProps = {
  label: ReactNode;
  value: TimeString;
  onChange: (v: TimeString) => void;
  /** Minutes between the times in the list; default 30 */
  step?: number;
  /** First and last time in the list, "HH:MM" */
  min?: TimeString;
  max?: TimeString;
  messages?: TimeMessages;
  hint?: ReactNode;
  error?: ReactNode;
  optional?: ReactNode;
} & Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "onChange" | "min" | "max" | "step"
>;

export function TimeField({ messages, ...props }: TimeFieldProps) {
  const fine = useFinePointer();
  return fine ? (
    <TimeFieldDesktop {...props} messages={messages} />
  ) : (
    <TimeFieldNative {...props} />
  );
}

/** Phone: the browser's time wheel, opened by a tap anywhere in the field */
function TimeFieldNative({
  label,
  value,
  onChange,
  step = 30,
  min,
  max,
  hint,
  error,
  optional,
  ...input
}: Omit<TimeFieldProps, "messages">) {
  return (
    <Field
      label={label}
      optional={optional}
      hint={hint}
      error={error}
      {...input}
      type="time"
      value={value}
      min={min}
      max={max}
      step={step * 60}
      onChange={(e) => onChange(e.target.value)}
      onClick={(e) => {
        try {
          e.currentTarget.showPicker?.();
        } catch {
          // not allowed here (some browsers): the wheel still opens on its own
        }
        input.onClick?.(e);
      }}
    />
  );
}

function TimeFieldDesktop({
  label,
  value,
  onChange,
  step = 30,
  min,
  max,
  messages = TIME_MESSAGES_RU,
  hint,
  error,
  optional,
  id,
  disabled,
  ...input
}: TimeFieldProps) {
  const auto = useId();
  const inputId = id ?? auto;
  const noteId = `${inputId}-note`;
  const listId = `${inputId}-list`;
  const root = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [text, setText] = useState(value);
  const [bad, setBad] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const slots = timeSlots(step, min, max);

  // value changed outside → show it (unless it's what is being typed)
  const [seen, setSeen] = useState(value);
  if (seen !== value) {
    setSeen(value);
    if (parseTime(text) !== value) {
      setText(value);
      setBad(false);
    }
  }

  // the chosen time, or the nearest one after it
  const nearest = () => {
    if (!value) return Math.max(slots.indexOf("09:00"), 0);
    const i = slots.findIndex((s) => toMin(s) >= toMin(value));
    return i < 0 ? slots.length - 1 : i;
  };

  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
  }, [open]);

  // keep the active option in view: centred on open, nearest while moving.
  // Scrolls only the list, never the page.
  const centred = useRef(false);
  useEffect(() => {
    if (!open) {
      centred.current = false;
      return;
    }
    const box = list.current;
    const item = box?.querySelector<HTMLElement>(`[data-i="${active}"]`);
    if (!box || !item) return;
    const top = item.offsetTop;
    const bottom = top + item.offsetHeight;
    if (!centred.current) {
      centred.current = true;
      box.scrollTop = top - (box.clientHeight - item.offsetHeight) / 2;
    } else if (top < box.scrollTop) {
      box.scrollTop = top;
    } else if (bottom > box.scrollTop + box.clientHeight) {
      box.scrollTop = bottom - box.clientHeight;
    }
  }, [open, active]);

  const openList = () => {
    if (disabled) return;
    setActive(nearest());
    setOpen(true);
  };
  const commit = (t: string) => {
    if (!t.trim()) {
      setBad(false);
      if (value) onChange("");
      return;
    }
    const v = parseTime(t);
    setBad(!v);
    if (v) {
      setText(v);
      if (v !== value) onChange(v);
    }
  };
  const pick = (v: TimeString) => {
    setText(v);
    setBad(false);
    if (v !== value) onChange(v);
    setOpen(false);
    field.current?.focus();
  };

  const shownError = error ?? (bad ? messages.invalid : undefined);

  return (
    <div ref={root} className="ob-date ob-time">
      <Frame
        frame={{ label, optional, hint, error: shownError || undefined }}
        id={inputId}
        noteId={noteId}
      >
        <span className="ob-field__control">
          <input
            ref={field}
            id={inputId}
            type="text"
            role="combobox"
            inputMode="numeric"
            autoComplete="off"
            placeholder={messages.placeholder}
            value={text}
            disabled={disabled}
            aria-invalid={shownError ? true : undefined}
            aria-describedby={shownError || hint ? noteId : undefined}
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            aria-activedescendant={
              open && active >= 0 ? `${listId}-${active}` : undefined
            }
            {...input}
            onChange={(e) => {
              setText(e.target.value);
              const v = parseTime(e.target.value);
              if (v && e.target.value.length >= 4) setBad(false);
            }}
            onClick={(e) => {
              if (!open) openList();
              input.onClick?.(e);
            }}
            onBlur={(e) => {
              commit(e.target.value);
              input.onBlur?.(e);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                if (!open) return openList();
                const d = e.key === "ArrowDown" ? 1 : -1;
                setActive((a) => Math.min(Math.max(a + d, 0), slots.length - 1));
              } else if (e.key === "Enter") {
                if (open && active >= 0) {
                  e.preventDefault();
                  pick(slots[active]);
                } else commit(text);
              } else if (e.key === "Escape" && open) {
                e.preventDefault();
                setOpen(false);
              }
              input.onKeyDown?.(e);
            }}
          />
          <button
            type="button"
            className="ob-date__btn"
            tabIndex={-1}
            aria-label={messages.open}
            disabled={disabled}
            onClick={() => (open ? setOpen(false) : openList())}
          >
            <Icon name="time" size={20} />
          </button>
        </span>
      </Frame>
      {open && (
        <div
          ref={list}
          id={listId}
          role="listbox"
          aria-label={typeof label === "string" ? label : undefined}
          className="ob-popover__panel ob-popover__panel--start ob-time__list"
        >
          {slots.map((s, i) => (
            <div
              key={s}
              id={`${listId}-${i}`}
              data-i={i}
              role="option"
              aria-selected={s === value}
              className={`ob-time__option${i === active ? " is-active" : ""}`}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(s)}
              onMouseMove={() => i !== active && setActive(i)}
            >
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
