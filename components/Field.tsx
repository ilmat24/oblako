import {
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
  useId,
  useState,
} from "react";

import { Icon } from "../icons";
import { useToolbar } from "./Toolbar";

/**
 * oblako · Field — label, input, then a hint or an error.
 * Size L: 48 high, 16px text (phones don't zoom), radius 12.
 *
 * Slots inside the frame: `start` (an icon) and `end` (a Select S, a Button S, a unit) —
 * quick add «[ Новая задача… | Проект ▾ | Добавить ]» is a Field with an `end`, not a new component.
 */
export function Field({
  label,
  optional,
  hint,
  error,
  errorNote,
  start,
  end,
  className,
  id,
  variant = "field",
  ...input
}: {
  label: ReactNode;
  /**
   * field  — white box with a border, label above (forms).
   * subtle — grey filled box, no border, label for screen readers only: a quiet «+ Добавить
   *          задачу» over a list. On focus it turns into the usual field (white, green border).
   */
  variant?: "field" | "subtle";
  /** Shown on the right of the label, e.g. «необязательно» */
  optional?: ReactNode;
  hint?: ReactNode;
  /** Replaces the hint and turns the border red */
  error?: ReactNode;
  /** Second, grey line under the error */
  errorNote?: ReactNode;
  /** Inside the frame on the left: an icon */
  start?: ReactNode;
  /** Inside the frame on the right: a Select S, a Button S, a unit («мин») */
  end?: ReactNode;
} & InputHTMLAttributes<HTMLInputElement>) {
  const auto = useId();
  const inputId = id ?? auto;
  const noteId = `${inputId}-note`;
  return (
    <div
      className={`ob-field${variant === "subtle" ? " ob-field--subtle" : ""}${error ? " ob-field--invalid" : ""}${className ? ` ${className}` : ""}`}
    >
      <label className="ob-field__label" htmlFor={inputId}>
        {label}
        {optional && <span className="ob-field__optional">{optional}</span>}
      </label>
      {start != null || end != null ? (
        <span className="ob-field__box">
          {start != null && <span className="ob-field__start">{start}</span>}
          <input
            id={inputId}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? noteId : undefined}
            {...input}
          />
          {end != null && <span className="ob-field__end">{end}</span>}
        </span>
      ) : (
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? noteId : undefined}
          {...input}
        />
      )}
      {error ? (
        <span id={noteId} className="ob-field__error">
          {error}
          {errorNote && <span className="ob-field__error-note">{errorNote}</span>}
        </span>
      ) : (
        hint && (
          <span id={noteId} className="ob-field__hint">
            {hint}
          </span>
        )
      )}
    </div>
  );
}

export interface FieldFrame {
  label: ReactNode;
  optional?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  errorNote?: ReactNode;
}

/** Label, control, hint/error — the same frame as Field, for any control */
export function Frame({
  frame,
  className,
  extra,
  id,
  noteId,
  children,
}: {
  frame: FieldFrame;
  className?: string;
  extra?: string;
  id: string;
  noteId: string;
  children: ReactNode;
}) {
  const { label, optional, hint, error, errorNote } = frame;
  return (
    <div
      className={`ob-field${extra ? ` ${extra}` : ""}${error ? " ob-field--invalid" : ""}${className ? ` ${className}` : ""}`}
    >
      <label className="ob-field__label" htmlFor={id}>
        {label}
        {optional && <span className="ob-field__optional">{optional}</span>}
      </label>
      {children}
      {error ? (
        <span id={noteId} className="ob-field__error">
          {error}
          {errorNote && <span className="ob-field__error-note">{errorNote}</span>}
        </span>
      ) : (
        hint && (
          <span id={noteId} className="ob-field__hint">
            {hint}
          </span>
        )
      )}
    </div>
  );
}

/**
 * oblako · Select — Field with a native list: one value out of a known set (project, status).
 * Native on purpose: the phone's own picker, keyboard and screen readers for free.
 * For 2–5 short options visible at once use Segmented instead.
 */
export function Select<T extends string>({
  label,
  optional,
  hint,
  error,
  errorNote,
  options,
  placeholder,
  className,
  id,
  variant: variantProp,
  size: sizeProp,
  ...select
}: FieldFrame & {
  options: { value: T; label: string }[];
  /** Grey first line when nothing is chosen (value "") */
  placeholder?: string;
  /**
   * field  — a form field: label above, L 48 box with a border.
   * inline — a filter in a bar above a list («Все статусы ▾»): looks like a tertiary button,
   *          label is for screen readers only. Toolbar on the grey page picks it by itself.
   */
  variant?: "field" | "inline";
  /** Height of the inline filter: S 32 · M 40 · L 48 (Toolbar sets it) */
  size?: "s" | "m" | "l";
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, "size">) {
  const bar = useToolbar();
  const variant = variantProp ?? (bar ? "inline" : "field");
  const size = sizeProp ?? bar?.size ?? "m";
  const auto = useId();
  const selectId = id ?? auto;
  const noteId = `${selectId}-note`;
  // Picked with the mouse: browsers keep it :focus-visible, so the CSS hides the green then
  const [byPointer, setByPointer] = useState(false);
  return (
    <Frame
      frame={{ label, optional, hint, error, errorNote }}
      className={className}
      extra={
        variant === "inline"
          ? `ob-field--select ob-field--inline ob-field--inline-${size}`
          : "ob-field--select"
      }
      id={selectId}
      noteId={noteId}
    >
      <span className="ob-field__control">
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? noteId : undefined}
          data-pointer={byPointer || undefined}
          {...select}
          onPointerDown={(e) => {
            setByPointer(true);
            select.onPointerDown?.(e);
          }}
          onKeyDown={(e) => {
            // Esc only closes the list the mouse opened; any other key is the keyboard working
            if (e.key !== "Escape") setByPointer(false);
            select.onKeyDown?.(e);
          }}
          onBlur={(e) => {
            setByPointer(false);
            select.onBlur?.(e);
          }}
        >
          {placeholder !== undefined && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <Icon name="chevronDown" className="ob-field__caret" />
      </span>
    </Frame>
  );
}

/**
 * oblako · Textarea — Field for several lines: descriptions, notes. Grows by hand
 * (resize ↕), starts at `rows` (3). With maxLength shows «12 / 160» under it.
 */
export function Textarea({
  label,
  optional,
  hint,
  error,
  errorNote,
  className,
  id,
  rows = 3,
  ...area
}: FieldFrame & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const auto = useId();
  const areaId = id ?? auto;
  const noteId = `${areaId}-note`;
  const max = area.maxLength;
  const len = typeof area.value === "string" ? area.value.length : undefined;
  return (
    <Frame
      frame={{
        label,
        optional:
          max !== undefined && len !== undefined ? (
            <span aria-live="polite">
              {len} / {max}
            </span>
          ) : (
            optional
          ),
        hint,
        error,
        errorNote,
      }}
      className={className}
      id={areaId}
      noteId={noteId}
    >
      <textarea
        id={areaId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? noteId : undefined}
        {...area}
      />
    </Frame>
  );
}

/** A label over any control that isn't a text field (a switch, a group of options). */
export function FieldGroup({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="ob-field">
      <span className="ob-field__label">{label}</span>
      {children}
    </div>
  );
}

/** Vertical stack of fields, 14px apart. `row` puts two side by side. */
export function Fields({ children, row }: { children: ReactNode; row?: boolean }) {
  return <div className={row ? "ob-fields__row" : "ob-fields"}>{children}</div>;
}
