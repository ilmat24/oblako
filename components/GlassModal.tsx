"use client";

import { type ReactNode, useEffect, useRef } from "react";

import { Icon } from "../icons";

/**
 * Glass modal: a light grey shell with a small title bar, a solid white panel inside
 * and an optional footer on the shell. The page behind is blurred.
 */
export function GlassModal({
  title,
  icon,
  footer,
  closeLabel,
  width,
  className,
  onClose,
  children,
}: {
  title: ReactNode;
  icon?: ReactNode;
  footer?: ReactNode;
  closeLabel: string;
  /** Width of the white panel's content, px; the shell grows around it. */
  width?: number;
  className?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  // Closing fades out a bit faster than opening; without motion it closes at once
  const close = () => {
    const dialog = ref.current;
    if (!dialog || dialog.dataset.closing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return onClose();
    dialog.dataset.closing = "true";
    setTimeout(onClose, 150);
  };

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className={className ? `gm ${className}` : "gm"}
      aria-label={typeof title === "string" ? title : undefined}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <header className="gm__head">
        {icon && <span className="gm__icon">{icon}</span>}
        <span className="gm__title">{title}</span>
        <button
          type="button"
          className="gm__close"
          aria-label={closeLabel}
          onClick={close}
        >
          {CLOSE_ICON}
        </button>
      </header>
      <div className="gm__body" style={width ? { width } : undefined}>
        {children}
      </div>
      {footer && <footer className="gm__foot">{footer}</footer>}
    </dialog>
  );
}

export const CLOSE_ICON = <Icon name="close" />;

/**
 * Small line icons for the title bar, 16px, stroke follows the text colour.
 * A title about one certificate shows the certificate's own type picture instead (site side).
 */
export const GlassIcons = {
  download: <Icon name="download" />,
  trash: <Icon name="trash" />,
};
