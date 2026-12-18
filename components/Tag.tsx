"use client";

import type { ElementType, ReactNode } from "react";

import { Icon } from "../icons";

/**
 * oblako · Tag — what something belongs to or is sorted by: a project, a category, a label.
 * Quiet on purpose (grey, small, a rounded rectangle, not a pill): it describes, it doesn't
 * announce. For a state or priority use Status; for a number, Badge; for a choice the user
 * makes in a filter, a Chip (not in the kit yet).
 * Static by default. Make it a link / button with `href` / `onClick`, or removable with
 * `onRemove` (a separate close button, so the tag itself can still be a link).
 * Short, one line: past 200px the text is cut with … and the full text is in `title`.
 *
 *   <Tag swatch="#10b981">Ремонт</Tag>
 *   <Tag onRemove={drop}>Школа</Tag>
 */
export function Tag({
  children,
  swatch,
  icon,
  href,
  onClick,
  onRemove,
  removeLabel,
  linkAs: LinkTag = "a",
  className,
}: {
  children: ReactNode;
  /** A colour that means something (a project's colour): a small dot before the text */
  swatch?: string;
  /** A 16px icon before the text */
  icon?: ReactNode;
  href?: string;
  onClick?: () => void;
  /** Adds a close button; the tag is the user's own (a filter, an added label) */
  onRemove?: () => void;
  /** Accessible name of the close button; default «Убрать: text» */
  removeLabel?: string;
  /** The link component, e.g. next/link; plain <a> by default */
  linkAs?: ElementType;
  className?: string;
}) {
  const text = typeof children === "string" ? children : undefined;
  const body = (
    <>
      {swatch && (
        <span className="ob-tag__swatch" style={{ background: swatch }} aria-hidden="true" />
      )}
      {icon && (
        <span className="ob-tag__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="ob-tag__label">{children}</span>
    </>
  );
  const action = !!(href || onClick);
  return (
    <span
      className={`ob-tag${action ? " ob-tag--action" : ""}${onRemove ? " ob-tag--removable" : ""}${className ? ` ${className}` : ""}`}
      title={text}
    >
      {href ? (
        <LinkTag href={href} className="ob-tag__main">
          {body}
        </LinkTag>
      ) : onClick ? (
        <button type="button" className="ob-tag__main" onClick={onClick}>
          {body}
        </button>
      ) : (
        <span className="ob-tag__main">{body}</span>
      )}
      {onRemove && (
        <button
          type="button"
          className="ob-tag__remove"
          aria-label={removeLabel ?? `Убрать: ${text ?? ""}`}
          onClick={onRemove}
        >
          <Icon name="close" />
        </button>
      )}
    </span>
  );
}
