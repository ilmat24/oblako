"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";

import { useToolbar } from "./Toolbar";

/**
 * oblako · Segmented — pick one of 2–3 options. One pill slides under the selected option.
 *   default  — grey track, white pill (constructor: language, format)
 *   floating — the «island» of the top bar: white card with a ring and a soft shadow, grey
 *              pill, can have icons. For the mode switch in the header. Always this look,
 *              with or without `size`.
 *   tile     — flat white tile with a grey pill, the radius of its size: the same surface as
 *              Select inline and tertiary Button. For a row of filters on the grey page next
 *              to them (Toolbar on the grey page picks it by itself). Follows `size` S · M · L.
 * A value that matches no option (a page outside the sections) — nothing is picked, no pill.
 */
/** Click feedback for an option's icon: a quick squash-and-pop (transform only). */
function popIcon(button: HTMLElement) {
  const icon = button.querySelector<HTMLElement>(".ob-seg__icon");
  if (!icon || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  icon.getAnimations().forEach((a) => a.cancel());
  icon.animate(
    [
      { transform: "scale(.94)", easing: "cubic-bezier(.2, .75, .3, 1)" },
      {
        transform: "translateY(-1px) scale(1.08)",
        offset: 0.46,
        easing: "cubic-bezier(.3, 0, .35, 1)",
      },
      { transform: "none" },
    ],
    { duration: 300 },
  );
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  wide,
  iconOnly,
  size: sizeProp,
  variant: variantProp,
  className,
}: {
  label: string;
  value: T;
  options: { value: T; label: ReactNode; icon?: ReactNode }[];
  onChange: (v: T) => void;
  /** Stretch to the parent's width, options share it equally */
  wide?: boolean;
  /** Show only icons; each option's `label` stays as its name for screen readers */
  iconOnly?: boolean;
  /** Height preset of the track: M 40 (forms) or L 48 (next to fields and L buttons) */
  size?: "s" | "m" | "l";
  variant?: "default" | "floating" | "tile";
  className?: string;
}) {
  const bar = useToolbar();
  const variant = variantProp ?? (bar?.surface === "page" ? "tile" : "default");
  const sizeSet = sizeProp ?? bar?.size;
  const size = sizeSet ?? "m";
  const rootRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  // Measure the selected option so any widths work; slide only after the first placement
  useLayoutEffect(() => {
    const root = rootRef.current;
    const pill = pillRef.current;
    if (!root || !pill) return;
    const place = () => {
      const active = root.querySelector<HTMLElement>('[aria-checked="true"]');
      // no option matches the value (a page outside the sections): no pill
      pill.classList.toggle("is-empty", !active);
      if (!active) return;
      pill.style.width = `${active.offsetWidth}px`;
      pill.style.transform = `translateX(${active.offsetLeft}px)`;
    };
    place();
    requestAnimationFrame(() => pill.classList.add("is-ready"));
    const ro = new ResizeObserver(place);
    ro.observe(root);
    return () => ro.disconnect();
  }, [value]);

  return (
    <div
      ref={rootRef}
      role="radiogroup"
      aria-label={label}
      className={`ob-seg ob-seg--${variant}${size !== "m" ? ` ob-seg--${size}` : ""}${variant === "floating" && sizeSet ? ` ob-seg--fit-${sizeSet}` : ""}${wide ? " ob-seg--wide" : ""}${className ? ` ${className}` : ""}`}
    >
      <span ref={pillRef} className="ob-seg__pill" aria-hidden="true" />
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          className={o.value === value ? "is-active" : undefined}
          onClick={(e) => {
            popIcon(e.currentTarget);
            onChange(o.value);
          }}
        >
          {o.icon && (
            <span className="ob-seg__icon" aria-hidden="true">
              {o.icon}
            </span>
          )}
          {iconOnly ? <span className="ob-seg__sr">{o.label}</span> : o.label}
        </button>
      ))}
    </div>
  );
}
