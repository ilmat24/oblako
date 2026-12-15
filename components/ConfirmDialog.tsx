"use client";

import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { Button } from "./Button";

/**
 * oblako · ConfirmDialog — «are you sure?» before something that can't be undone.
 * Same as the site's «delete download» window: white, 420 wide, title, what is affected,
 * a hint, then Cancel + the action on the right. Focus starts on Cancel (an Enter by
 * habit doesn't delete); Esc / a click outside cancel too (not while busy). An async onConfirm keeps the window open and busy
 * until it settles; if it throws, `error` is shown and the window stays.
 *
 *   {asking && (
 *     <ConfirmDialog title="Удалить элемент?" confirmLabel="Удалить" cancelLabel="Отмена"
 *       error="Не получилось. Попробуйте ещё раз." onConfirm={remove} onClose={() => setAsking(false)}>
 *       <ConfirmDialogSubject>«Элемент 1»</ConfirmDialogSubject>
 *       <ConfirmDialogHint>Это нельзя отменить.</ConfirmDialogHint>
 *     </ConfirmDialog>
 *   )}
 */
export function ConfirmDialog({
  title,
  confirmLabel,
  cancelLabel,
  danger = true,
  error,
  onConfirm,
  onClose,
  children,
}: {
  title: ReactNode;
  confirmLabel: string;
  cancelLabel: string;
  /** Red action (delete, cancel a booking); false → the main green button */
  danger?: boolean;
  /** Shown when onConfirm throws */
  error?: ReactNode;
  onConfirm: () => void | Promise<void>;
  /** Called after the window has closed; `done` — the action went through */
  onClose: (done: boolean) => void;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  const close = (done: boolean) => {
    const dialog = ref.current;
    if (!dialog || dialog.dataset.closing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return onClose(done);
    dialog.dataset.closing = "true";
    setTimeout(() => onClose(done), 150);
  };

  const confirm = async () => {
    setBusy(true);
    setFailed(false);
    try {
      await onConfirm();
      close(true);
    } catch {
      setFailed(true);
      setBusy(false);
    }
  };

  return (
    <dialog
      ref={ref}
      className="ob-confirm"
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) close(false);
      }}
      onClick={(e) => e.target === e.currentTarget && !busy && close(false)}
    >
      <h2 id={titleId} className="ob-confirm__title">
        {title}
      </h2>
      {children}
      {failed && error && (
        <p className="ob-confirm__error" role="alert">
          {error}
        </p>
      )}
      <div className="ob-confirm__actions">
        <Button variant="tertiary" onClick={() => close(false)} disabled={busy}>
          {cancelLabel}
        </Button>
        <Button
          variant={danger ? "danger" : "primary"}
          onClick={confirm}
          disabled={busy}
          aria-busy={busy || undefined}
        >
          {confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}

/** The thing affected, on a grey plate: a picture/icon + name + details */
export function ConfirmDialogSubject({
  icon,
  sub,
  children,
}: {
  icon?: ReactNode;
  sub?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="ob-confirm__subject">
      {icon}
      <div className="ob-confirm__subject-text">
        <div className="ob-confirm__name">{children}</div>
        {sub && <div className="ob-confirm__sub">{sub}</div>}
      </div>
    </div>
  );
}

/** What happens next, one or two short sentences */
export function ConfirmDialogHint({ children }: { children: ReactNode }) {
  return <p className="ob-confirm__hint">{children}</p>;
}
