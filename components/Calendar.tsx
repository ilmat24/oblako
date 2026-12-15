"use client";

import { type KeyboardEvent, useEffect, useRef, useState } from "react";

import { Icon } from "../icons";

/**
 * oblako · Calendar — a month grid to pick one day. Used inside DateField's panel; can stand
 * alone. Keyboard as in the W3C APG date picker: arrows — day / week, Home / End — start /
 * end of the week, PageUp / PageDown — month (with Shift — year), Enter / Space — pick.
 * One day is in the tab order (roving tabindex), the rest are reached with arrows.
 */

/** "YYYY-MM-DD", local time */
type Iso = string;

const iso = (d: Date): Iso =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const parseIso = (v: Iso | undefined) => {
  if (!v) return null;
  const [y, m, d] = v.split("-").map(Number);
  return y && m && d ? new Date(y, m - 1, d) : null;
};

const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/** Same day number in another month, clamped to its length (31 Jan + 1 month → 28 Feb) */
const addMonths = (d: Date, n: number) => {
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
};

/** 1 = Monday … 7 = Sunday, from the language (US English starts on Sunday) */
export function firstDayOfWeek(lang: string) {
  try {
    const loc = new Intl.Locale(lang) as Intl.Locale & {
      getWeekInfo?: () => { firstDay: number };
      weekInfo?: { firstDay: number };
    };
    const info = loc.getWeekInfo?.() ?? loc.weekInfo;
    if (info) return info.firstDay;
  } catch {
    /* old browser: fall through */
  }
  return lang.toLowerCase().startsWith("en") ? 7 : 1;
}

export interface CalendarLabels {
  prevMonth: string;
  nextMonth: string;
  today: string;
}

export const CALENDAR_LABELS_RU: CalendarLabels = {
  prevMonth: "Предыдущий месяц",
  nextMonth: "Следующий месяц",
  today: "Сегодня",
};

export function Calendar({
  value,
  onSelect,
  min,
  max,
  range,
  lang = "ru",
  labels = CALENDAR_LABELS_RU,
  autoFocus = false,
  label,
}: {
  value?: Iso;
  onSelect: (v: Iso) => void;
  min?: Iso;
  max?: Iso;
  /** Highlight a period (DateRange): its ends and the days between */
  range?: { from: Iso; to: Iso };
  lang?: string;
  labels?: CalendarLabels;
  /** Put the focus on the chosen day (or today) when shown — opening it from the keyboard */
  autoFocus?: boolean;
  /** Accessible name of the grid, e.g. the field's label */
  label?: string;
}) {
  const today = iso(new Date());
  const start = parseIso(value) ?? parseIso(today)!;
  const [focused, setFocused] = useState<Date>(start);
  const [kbd, setKbd] = useState(autoFocus);
  const grid = useRef<HTMLTableElement>(null);

  // A new value from outside (typed in the field) shows its month
  const [seen, setSeen] = useState(value);
  if (value !== seen) {
    setSeen(value);
    const v = parseIso(value);
    if (v) setFocused(v);
  }

  useEffect(() => {
    if (!kbd) return;
    grid.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();
  }, [focused, kbd]);

  const off = (d: Iso) => (!!min && d < min) || (!!max && d > max);

  // 6 weeks from the first day of the week on or before the 1st
  const first = new Date(focused.getFullYear(), focused.getMonth(), 1);
  const wd = firstDayOfWeek(lang); // 1..7
  const shift = (first.getDay() - (wd % 7) + 7) % 7;
  const gridStart = addDays(first, -shift);
  const days = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));
  const weeks = Array.from({ length: 6 }, (_, w) => days.slice(w * 7, w * 7 + 7));

  const month = new Intl.DateTimeFormat(lang, {
    month: "long",
    year: "numeric",
  }).format(first);
  const weekdayShort = new Intl.DateTimeFormat(lang, { weekday: "short" });
  const weekdayLong = new Intl.DateTimeFormat(lang, { weekday: "long" });
  const dayLong = new Intl.DateTimeFormat(lang, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const move = (d: Date) => {
    setKbd(true);
    setFocused(d);
  };

  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focused, -1),
      ArrowRight: () => addDays(focused, 1),
      ArrowUp: () => addDays(focused, -7),
      ArrowDown: () => addDays(focused, 7),
      Home: () => addDays(focused, -((focused.getDay() - (wd % 7) + 7) % 7)),
      End: () => addDays(focused, 6 - ((focused.getDay() - (wd % 7) + 7) % 7)),
      PageUp: () => addMonths(focused, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focused, e.shiftKey ? 12 : 1),
    };
    if (keys[e.key]) {
      e.preventDefault();
      move(keys[e.key]());
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const v = iso(focused);
      if (!off(v)) onSelect(v);
    }
  };

  const from = range?.from;
  const to = range?.to;
  const lo = from && to && from <= to ? from : undefined;
  const hi = from && to && from <= to ? to : undefined;

  return (
    <div className="ob-cal">
      <div className="ob-cal__head">
        <span className="ob-cal__month" aria-live="polite">
          {month.charAt(0).toUpperCase() + month.slice(1)}
        </span>
        <button
          type="button"
          className="ob-cal__nav"
          aria-label={labels.prevMonth}
          onClick={() => setFocused(addMonths(focused, -1))}
        >
          <Icon name="chevronLeft" />
        </button>
        <button
          type="button"
          className="ob-cal__nav"
          aria-label={labels.nextMonth}
          onClick={() => setFocused(addMonths(focused, 1))}
        >
          <Icon name="chevronRight" />
        </button>
      </div>
      <table
        ref={grid}
        className="ob-cal__grid"
        role="grid"
        aria-label={label ?? month}
      >
        <thead>
          <tr>
            {weeks[0].map((d) => (
              <th key={d.getDay()} scope="col" abbr={weekdayLong.format(d)}>
                {weekdayShort.format(d).replace(".", "")}
              </th>
            ))}
          </tr>
        </thead>
        <tbody onKeyDown={onKey}>
          {weeks.map((w) => (
            <tr key={iso(w[0])}>
              {w.map((d) => {
                const v = iso(d);
                const outside = d.getMonth() !== first.getMonth();
                const selected = v === value;
                const cls = [
                  "ob-cal__day",
                  outside && "is-outside",
                  v === today && "is-today",
                  selected && "is-selected",
                  lo && hi && v > lo && v < hi && "is-between",
                  (v === lo || v === hi) && "is-end",
                ]
                  .filter(Boolean)
                  .join(" ");
                return (
                  <td key={v} role="gridcell" aria-selected={selected || undefined}>
                    <button
                      type="button"
                      className={cls}
                      tabIndex={v === iso(focused) ? 0 : -1}
                      disabled={off(v)}
                      aria-current={v === today ? "date" : undefined}
                      aria-label={dayLong.format(d)}
                      onClick={() => onSelect(v)}
                    >
                      {d.getDate()}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="ob-cal__foot">
        <button
          type="button"
          className="ob-cal__today"
          disabled={off(today)}
          onClick={() => onSelect(today)}
        >
          {labels.today}
        </button>
      </div>
    </div>
  );
}
