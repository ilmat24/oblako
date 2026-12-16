"use client";

import { createContext, type ReactNode, useContext } from "react";

/**
 * oblako · Toolbar — the bar above a list or a page section: title, count, the main action
 * next to the title, and filters / view switch on the right.
 *
 * It sets the look of what's inside so a page can't mix it up:
 *   - one size for the whole row (`size`, default M 40) for Button, IconButton, Select, Segmented;
 *   - on the grey page (`surface="page"`): Segmented → floating, Select → inline filter;
 *     3D buttons (primary / secondary) are not allowed here, use tertiary;
 *   - inside a white container (`surface="white"`): Segmented default, tertiary turns grey.
 */
export type ToolbarSize = "s" | "m" | "l";
export type ToolbarSurface = "page" | "white";

const ToolbarContext = createContext<{
  size: ToolbarSize;
  surface: ToolbarSurface;
} | null>(null);

/** Inside a Toolbar: its row size and surface; null elsewhere. For kit components only. */
export function useToolbar() {
  return useContext(ToolbarContext);
}

const warned = new Set<string>();
/** Dev-only hint when a component is used against the kit rules. Once per message. */
export function kitWarn(message: string) {
  if (process.env.NODE_ENV === "production" || warned.has(message)) return;
  warned.add(message);
  console.warn(`oblako: ${message}`);
}

export function Toolbar({
  title,
  count,
  action,
  children,
  size = "m",
  surface = "page",
  level = 2,
  className,
}: {
  title: ReactNode;
  /** Number next to the title (how many items in the list) */
  count?: number;
  /** The main action, right after the title: «+ Проект» */
  action?: ReactNode;
  /** Right side: filters (Select), view switch (Segmented), icon buttons */
  children?: ReactNode;
  size?: ToolbarSize;
  surface?: ToolbarSurface;
  /** Heading level of the title */
  level?: 2 | 3;
  className?: string;
}) {
  const Heading = level === 3 ? "h3" : "h2";
  return (
    <ToolbarContext.Provider value={{ size, surface }}>
      <div
        className={`ob-toolbar ob-toolbar--${size}${surface === "white" ? " ob-on-white" : ""}${className ? ` ${className}` : ""}`}
      >
        <div className="ob-toolbar__start">
          <Heading className="ob-toolbar__title">{title}</Heading>
          {count !== undefined && <span className="ob-toolbar__count">{count}</span>}
          {action}
        </div>
        {children && <div className="ob-toolbar__end">{children}</div>}
      </div>
    </ToolbarContext.Provider>
  );
}
