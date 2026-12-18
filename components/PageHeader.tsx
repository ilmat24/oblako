"use client";

import type { ElementType, ReactNode } from "react";

import { Icon } from "../icons";

/** A step up the page tree: a link (href) or a button (onClick) */
export interface PageHeaderStep {
  label: string;
  href?: string;
  onClick?: () => void;
}

/**
 * oblako · PageHeader — the top of a page: where you are, the title, what it's for, the actions.
 *   size="m"     — standard (default): title 24, for most pages
 *   size="large" — big: title 48 (24 on a phone), the page's one main heading, like the
 *                  certificates stats page. Use where the title is the screen's accent.
 * Way up: `breadcrumbs` — the path `[{label, href}, …, {label}]`, the last one is this page
 * (not a link). Even a page one level down gets two steps («Обзор / Проект»). There is no
 * «back» button on purpose: it is ambiguous (history or parent?) and doubles the crumbs.
 * On a phone the trail folds to one step up with an arrow.
 * `icon` sits in its own column before the title (the description lines up with the title,
 * not the icon), `description` is the grey text under it, `actions` go on the right (on a
 * phone — under the title), `children` sit under the title row (tabs).
 * Text lines up by its ink, not its box: letters have side bearing, so title, description
 * and the first crumb are pulled left by a little (see page-header.css).
 *
 *   <PageHeader
 *     breadcrumbs={[{ label: "Настройки", href: "/settings" }, { label: "Команда" }]}
 *     title="Участники команды"
 *     description="Права доступа и приглашения."
 *     actions={<Button size="m">Пригласить</Button>}
 *   />
 */
export function PageHeader({
  title,
  description,
  size = "m",
  breadcrumbs,
  icon,
  actions,
  linkAs: LinkTag = "a",
  breadcrumbsLabel = "Путь к странице",
  className,
  children,
}: {
  title: ReactNode;
  /** Grey text under the title */
  description?: ReactNode;
  size?: "m" | "large";
  /** The path to this page; the last item is the page itself */
  breadcrumbs?: PageHeaderStep[];
  /** Before the title (a project's icon) */
  icon?: ReactNode;
  /** On the right: Buttons, IconButtons */
  actions?: ReactNode;
  /** The link component, e.g. next/link; plain <a> by default */
  linkAs?: ElementType;
  /** Accessible name of the breadcrumbs */
  breadcrumbsLabel?: string;
  className?: string;
  /** Under the title row: Tabs, a Toolbar */
  children?: ReactNode;
}) {
  const trail = breadcrumbs && breadcrumbs.length > 0 ? breadcrumbs : null;
  return (
    <header
      className={`ob-page-header${size === "large" ? " ob-page-header--large" : ""}${icon ? " ob-page-header--icon" : ""}${className ? ` ${className}` : ""}`}
    >
      {trail && (
        <nav className="ob-page-header__crumbs" aria-label={breadcrumbsLabel}>
          <ol>
            {trail.map((s, i) => {
              const last = i === trail.length - 1;
              return (
                <li key={`${i}-${s.label}`}>
                  {i === trail.length - 2 && (
                    <Icon name="chevronLeft" className="ob-page-header__up" />
                  )}
                  {last ? (
                    <span aria-current="page">{s.label}</span>
                  ) : s.href ? (
                    <LinkTag href={s.href}>{s.label}</LinkTag>
                  ) : (
                    <button type="button" onClick={s.onClick}>
                      {s.label}
                    </button>
                  )}
                  {!last && (
                    <Icon
                      name="chevronRight"
                      className="ob-page-header__sep"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      )}
      <div className="ob-page-header__row">
        <div className="ob-page-header__main">
          {icon && <span className="ob-page-header__icon">{icon}</span>}
          <h1 className="ob-page-header__title">{title}</h1>
          {description != null && <p className="ob-page-header__desc">{description}</p>}
        </div>
        {actions != null && <div className="ob-page-header__actions">{actions}</div>}
      </div>
      {children}
    </header>
  );
}
