"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { Icon } from "../icons";

/**
 * oblako · Toast — a short dark note at the bottom: «Задача удалена · Отменить».
 * For the result of an action the user just did, ideally with a way back. Goes away after
 * 5s (8s with an action); a hover or focus holds it. Not for errors that need a fix —
 * those stay next to the thing (Field error, ConfirmDialog).
 *
 *   <ToastProvider>…app…</ToastProvider>
 *   const toast = useToast();
 *   toast({ text: "Задача удалена", action: { label: "Отменить", onClick: undo } });
 */
export interface ToastOptions {
  text: ReactNode;
  action?: { label: string; onClick: () => void };
  /** ms; default 5000, or 8000 with an action */
  duration?: number;
}

interface Item extends ToastOptions {
  id: number;
  closing?: boolean;
}

const ToastCtx = createContext<(t: ToastOptions) => void>(() => {});

export const useToast = () => useContext(ToastCtx);

const EXIT_MS = 150;

export function ToastProvider({
  closeLabel = "Закрыть",
  children,
}: {
  closeLabel?: string;
  children: ReactNode;
}) {
  const [items, setItems] = useState<Item[]>([]);
  const next = useRef(0);
  const close = useCallback((id: number) => {
    setItems((l) => l.map((t) => (t.id === id ? { ...t, closing: true } : t)));
    window.setTimeout(() => setItems((l) => l.filter((t) => t.id !== id)), EXIT_MS);
  }, []);
  const show = useCallback((t: ToastOptions) => {
    const id = ++next.current;
    // at most three on screen: the oldest goes
    setItems((l) => [...l.slice(-2), { ...t, id }]);
  }, []);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div className="ob-toasts" role="status" aria-live="polite">
        {items.map((t) => (
          <ToastView
            key={t.id}
            item={t}
            onClose={() => close(t.id)}
            closeLabel={closeLabel}
          />
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

function ToastView({
  item,
  onClose,
  closeLabel,
}: {
  item: Item;
  onClose: () => void;
  closeLabel: string;
}) {
  const [held, setHeld] = useState(false);
  const ms = item.duration ?? (item.action ? 8000 : 5000);
  useEffect(() => {
    if (held || item.closing) return;
    const t = window.setTimeout(onClose, ms);
    return () => window.clearTimeout(t);
  }, [held, item.closing, ms, onClose]);
  return (
    <div
      className={`ob-toast${item.closing ? " is-closing" : ""}`}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <span className="ob-toast__text">{item.text}</span>
      {item.action && (
        <button
          type="button"
          className="ob-toast__action"
          onClick={() => {
            item.action?.onClick();
            onClose();
          }}
        >
          {item.action.label}
        </button>
      )}
      <button
        type="button"
        className="ob-toast__close"
        aria-label={closeLabel}
        onClick={onClose}
      >
        <Icon name="close" size={16} />
      </button>
    </div>
  );
}
