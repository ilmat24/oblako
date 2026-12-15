"use client";

import {
  type InputHTMLAttributes,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { Icon } from "../icons";
import { Calendar, type CalendarLabels } from "./Calendar";
import { Field, Frame } from "./Field";
import { Segmented } from "./Segmented";

/**
 * oblako · DateField and DateRange — a date you type or pick in the browser's own calendar.
 *
 * Native <input type="date"> on purpose: typing, the phone's wheel, keyboard and screen
 * readers come for free. What the browser doesn't do, these add (see README «Даты»):
 *   - the chosen date spelled out in the interface language under the field
 *     («пятница, 18 декабря 2026») — the field itself shows the browser's format;
 *   - a clear error when a typed date is outside min / max;
 *   - DateRange: ready periods («7 дней», «30 дней») and «по» not earlier than «с».
 * Computer (mouse): a text field in the interface language's format («дд.мм.гггг») + our
 * Calendar under it — a click anywhere on the field opens it, ↓ moves into it, Esc closes.
 * Phone (touch): the native field, and a tap anywhere on it opens the system wheel.
 */

/** Dates are "YYYY-MM-DD" strings, local time, like the input's own value */
export type DateString = string;

export interface DateMessages {
  /** Typed date earlier than min */
  tooEarly: (min: string) => string;
  /** Typed date later than max */
  tooLate: (max: string) => string;
  /** DateRange: «по» earlier than «с» */
  endBeforeStart: string;
  /** DateRange: the preset shown when the dates match no ready period */
  custom: string;
  /** DateRange: under the fields, «8 дней» */
  days: (n: number) => string;
  /** Typed text that isn't a date; gets the format, e.g. «дд.мм.гггг» */
  invalid: (format: string) => string;
  /** Letters for the format hint and placeholder */
  letters: { day: string; month: string; year: string };
  /** Calendar buttons and the field's calendar button */
  calendar: CalendarLabels & { open: string };
}

export const DATE_MESSAGES_RU: DateMessages = {
  tooEarly: (d) => `Не раньше ${d}`,
  tooLate: (d) => `Не позже ${d}`,
  endBeforeStart: "Конец периода раньше начала",
  custom: "Свой",
  invalid: (f) => `Введите дату в виде ${f}`,
  letters: { day: "дд", month: "мм", year: "гггг" },
  calendar: {
    prevMonth: "Предыдущий месяц",
    nextMonth: "Следующий месяц",
    today: "Сегодня",
    open: "Открыть календарь",
  },
  days: (n) =>
    `${n} ${n % 10 === 1 && n % 100 !== 11 ? "день" : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? "дня" : "дней"}`,
};

const toDate = (v: DateString) => {
  const [y, m, d] = v.split("-").map(Number);
  return y && m && d ? new Date(y, m - 1, d) : null;
};

export const toDateString = (d: Date): DateString =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** «пятница, 18 декабря 2026» in the given language */
export function spellDate(v: DateString, lang: string, weekday = true) {
  const d = toDate(v);
  if (!d) return "";
  return new Intl.DateTimeFormat(lang, {
    weekday: weekday ? "long" : undefined,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

/** «9–15 декабря 2026 г.»: the language's own way to shorten a period */
export function spellRange(from: DateString, to: DateString, lang: string) {
  const a = toDate(from);
  const b = toDate(to);
  if (!a || !b) return "";
  return new Intl.DateTimeFormat(lang, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).formatRange(a, b);
}

/** The language's numeric date: order of parts and the separator («25.12.2026», «12/25/2026») */
function dateShape(lang: string) {
  const parts = new Intl.DateTimeFormat(lang, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).formatToParts(new Date(2026, 11, 25));
  const order = parts
    .filter((p) => p.type === "day" || p.type === "month" || p.type === "year")
    .map((p) => p.type as "day" | "month" | "year");
  const sep = parts.find((p) => p.type === "literal")?.value.trim() || ".";
  return { order, sep };
}

/** «дд.мм.гггг» in the language's order */
export function dateFormat(lang: string, letters: DateMessages["letters"]) {
  const { order, sep } = dateShape(lang);
  return order.map((k) => letters[k]).join(sep);
}

/** "YYYY-MM-DD" → «15.03.2027» in the language's order */
export function formatDate(v: DateString, lang: string) {
  const d = toDate(v);
  if (!d) return "";
  const { order, sep } = dateShape(lang);
  const n = {
    day: String(d.getDate()).padStart(2, "0"),
    month: String(d.getMonth() + 1).padStart(2, "0"),
    year: String(d.getFullYear()),
  };
  return order.map((k) => n[k]).join(sep);
}

/** Typed text → "YYYY-MM-DD", or null. Any separator; 8 digits without one work too */
export function parseDate(text: string, lang: string): DateString | null {
  const { order } = dateShape(lang);
  const t = text.trim();
  let nums = t.split(/[^0-9]+/).filter(Boolean);
  if (nums.length === 1 && nums[0].length === 8) {
    const s = nums[0];
    const at = order.indexOf("year");
    nums =
      at === 0
        ? [s.slice(0, 4), s.slice(4, 6), s.slice(6)]
        : at === 2
          ? [s.slice(0, 2), s.slice(2, 4), s.slice(4)]
          : nums;
  }
  if (nums.length !== 3) return null;
  const n = Object.fromEntries(order.map((k, i) => [k, Number(nums[i])])) as Record<
    "day" | "month" | "year",
    number
  >;
  if (String(nums[order.indexOf("year")]).length !== 4) return null;
  const d = new Date(n.year, n.month - 1, n.day);
  if (
    d.getFullYear() !== n.year ||
    d.getMonth() !== n.month - 1 ||
    d.getDate() !== n.day
  )
    return null; // 31.02 and the like
  return toDateString(d);
}

/** true on a computer with a mouse; phones and tablets get the native field */
const FINE = "(hover: hover) and (pointer: fine)";
export function useFinePointer() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(FINE);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(FINE).matches,
    () => true,
  );
}

/** The error for a value against min / max, or null */
function rangeError(
  value: DateString,
  min: DateString | undefined,
  max: DateString | undefined,
  lang: string,
  m: DateMessages,
) {
  if (!value || !toDate(value)) return null;
  if (min && value < min) return m.tooEarly(spellDate(min, lang, false));
  if (max && value > max) return m.tooLate(spellDate(max, lang, false));
  return null;
}

type DateFieldProps = {
  label: ReactNode;
  value: DateString;
  onChange: (v: DateString) => void;
  min?: DateString;
  max?: DateString;
  /** Language for the spelled-out date and messages' dates, e.g. "ru", "en", "es" */
  lang?: string;
  messages?: DateMessages;
  /** Your own hint; the spelled-out date is added after it */
  hint?: ReactNode;
  /** An error from outside (required, server); wins over min / max */
  error?: ReactNode;
  optional?: ReactNode;
  /** Show «пятница, 18 декабря 2026» under the field (default on) */
  spellOut?: boolean;
} & Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "onChange" | "min" | "max" | "lang"
>;

export function DateField({
  range,
  ...props
}: DateFieldProps & { range?: DateRangeValue }) {
  const fine = useFinePointer();
  return fine ? (
    <DateFieldDesktop {...props} range={range} />
  ) : (
    <DateFieldNative {...props} />
  );
}

/** Hint line: your hint · the date spelled out */
function hintLine(hint: ReactNode, spelled: string) {
  return hint && spelled ? (
    <>
      {hint} · {spelled}
    </>
  ) : (
    hint || spelled || undefined
  );
}

/** Phone: the browser's field; a tap anywhere opens the system picker, not only the icon */
function DateFieldNative({
  label,
  value,
  onChange,
  min,
  max,
  lang = "ru",
  messages = DATE_MESSAGES_RU,
  hint,
  error,
  optional,
  spellOut = true,
  ...input
}: DateFieldProps) {
  const shownError = error ?? rangeError(value, min, max, lang, messages);
  const spelled = spellOut && value ? spellDate(value, lang) : "";
  return (
    <Field
      label={label}
      optional={optional}
      type="date"
      value={value}
      min={min}
      max={max}
      onChange={(e) => onChange(e.target.value)}
      onClick={(e) => {
        try {
          e.currentTarget.showPicker?.();
        } catch {
          /* not allowed here (e.g. inside a cross-origin frame): the icon still works */
        }
        input.onClick?.(e);
      }}
      error={shownError || undefined}
      hint={hintLine(hint, spelled)}
      {...input}
    />
  );
}

/** Computer: typed in the interface's format + our Calendar in a panel under the field */
function DateFieldDesktop({
  label,
  value,
  onChange,
  min,
  max,
  lang = "ru",
  messages = DATE_MESSAGES_RU,
  hint,
  error,
  optional,
  spellOut = true,
  range,
  id,
  className,
  disabled,
  ...input
}: DateFieldProps & { range?: DateRangeValue }) {
  const auto = useId();
  const inputId = id ?? auto;
  const noteId = `${inputId}-note`;
  const panelId = `${inputId}-cal`;
  const root = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [text, setText] = useState(() => formatDate(value, lang));
  const [bad, setBad] = useState(false);
  const [open, setOpen] = useState(false);
  const [byKeyboard, setByKeyboard] = useState(false);

  // value or language changed outside → show it (unless it's what is being typed)
  const [seen, setSeen] = useState({ value, lang });
  if (seen.value !== value || seen.lang !== lang) {
    setSeen({ value, lang });
    if (parseDate(text, lang) !== value || seen.lang !== lang) {
      setText(formatDate(value, lang));
      setBad(false);
    }
  }

  // close on a click outside
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
  }, [open]);

  const format = dateFormat(lang, messages.letters);
  const shownError =
    error ??
    (bad ? messages.invalid(format) : rangeError(value, min, max, lang, messages));
  const spelled = spellOut && value && !bad ? spellDate(value, lang) : "";

  const commit = (t: string) => {
    if (!t.trim()) {
      setBad(false);
      if (value) onChange("");
      return;
    }
    const v = parseDate(t, lang);
    setBad(!v);
    if (v && v !== value) onChange(v);
  };
  const pick = (v: DateString) => {
    setText(formatDate(v, lang));
    setBad(false);
    onChange(v);
    setOpen(false);
    field.current?.focus();
  };
  const openWith = (kbd: boolean) => {
    if (disabled) return;
    setByKeyboard(kbd);
    setOpen(true);
  };

  return (
    <div
      ref={root}
      className={`ob-date ob-popover${className ? ` ${className}` : ""}`}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          setOpen(false);
          field.current?.focus();
        }
      }}
    >
      <Frame
        frame={{
          label,
          optional,
          hint: hintLine(hint, spelled),
          error: shownError || undefined,
        }}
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
            placeholder={format}
            value={text}
            disabled={disabled}
            aria-invalid={shownError ? true : undefined}
            aria-describedby={shownError || hint || spelled ? noteId : undefined}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={open ? panelId : undefined}
            {...input}
            onChange={(e) => {
              setText(e.target.value);
              const v = parseDate(e.target.value, lang);
              if (v) {
                setBad(false);
                if (v !== value) onChange(v);
              }
            }}
            onBlur={(e) => {
              commit(e.target.value);
              input.onBlur?.(e);
            }}
            onClick={(e) => {
              openWith(false);
              input.onClick?.(e);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || (e.key === "ArrowDown" && e.altKey)) {
                e.preventDefault();
                openWith(true);
              } else if (e.key === "Enter") {
                commit(text);
              }
              input.onKeyDown?.(e);
            }}
          />
          <button
            type="button"
            className="ob-date__btn"
            tabIndex={-1}
            aria-label={messages.calendar.open}
            disabled={disabled}
            onClick={() => (open ? setOpen(false) : openWith(false))}
          >
            <Icon name="calendar" size={20} />
          </button>
        </span>
      </Frame>
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label={typeof label === "string" ? label : undefined}
          className="ob-popover__panel ob-popover__panel--start ob-date__panel"
        >
          <Calendar
            value={value || undefined}
            onSelect={pick}
            min={min}
            max={max}
            range={range}
            lang={lang}
            labels={messages.calendar}
            autoFocus={byKeyboard}
            label={typeof label === "string" ? label : undefined}
          />
        </div>
      )}
    </div>
  );
}

export interface DatePreset {
  value: string;
  label: string;
  /** Last N days including today; null = no dates (all time) */
  days: number | null;
}

export interface DateRangeValue {
  from: DateString;
  to: DateString;
}

/** The dates of a preset, counted back from today */
export function presetRange(days: number | null, today = new Date()): DateRangeValue {
  if (days === null) return { from: "", to: "" };
  const from = new Date(today);
  from.setDate(today.getDate() - (days - 1));
  return { from: toDateString(from), to: toDateString(today) };
}

export function DateRange({
  value,
  onChange,
  presets,
  fromLabel = "С",
  toLabel = "По",
  presetsLabel = "Период",
  min,
  max,
  lang = "ru",
  messages = DATE_MESSAGES_RU,
  className,
}: {
  value: DateRangeValue;
  onChange: (v: DateRangeValue) => void;
  /** Ready periods above the fields; «Свой» is added when the dates match none */
  presets?: DatePreset[];
  fromLabel?: ReactNode;
  toLabel?: ReactNode;
  presetsLabel?: string;
  min?: DateString;
  max?: DateString;
  lang?: string;
  messages?: DateMessages;
  className?: string;
}) {
  const matched = presets?.find((p) => {
    const r = presetRange(p.days);
    return r.from === value.from && r.to === value.to;
  });
  const backwards = !!value.from && !!value.to && value.to < value.from;
  const a = toDate(value.from);
  const b = toDate(value.to);
  const length = a && b && !backwards ? Math.round((+b - +a) / 86_400_000) + 1 : 0;
  return (
    <div className={`ob-date-range${className ? ` ${className}` : ""}`}>
      {presets && (
        <Segmented
          label={presetsLabel}
          value={matched?.value ?? "custom"}
          onChange={(v) => {
            const p = presets.find((x) => x.value === v);
            if (p) onChange(presetRange(p.days));
          }}
          options={[
            ...presets.map((p) => ({ value: p.value, label: p.label })),
            ...(matched ? [] : [{ value: "custom", label: messages.custom }]),
          ]}
        />
      )}
      <div className="ob-date-range__fields">
        <DateField
          label={fromLabel}
          value={value.from}
          onChange={(from) => onChange({ ...value, from })}
          range={value}
          min={min}
          max={max}
          lang={lang}
          messages={messages}
          spellOut={false}
        />
        <DateField
          label={toLabel}
          value={value.to}
          onChange={(to) => onChange({ ...value, to })}
          range={value}
          min={value.from || min}
          max={max}
          lang={lang}
          messages={messages}
          spellOut={false}
          error={backwards ? messages.endBeforeStart : undefined}
        />
      </div>
      {length > 0 && (
        <p className="ob-date-range__summary" aria-live="polite">
          {spellRange(value.from, value.to, lang)} · {messages.days(length)}
        </p>
      )}
    </div>
  );
}
