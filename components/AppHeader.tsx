import type { ComponentPropsWithRef, ReactNode } from "react";

/**
 * oblako · AppHeader — the top bar of every app on oblako. Three zones:
 *   brand  — logo + product name (use <Brand>), always on the left
 *   center — optional: the app's main switch (e.g. «Учебные / Подарочные»). Centred on wide
 *            screens; from 900px down it drops to its own full-width row under the brand
 *   end    — page links (`nav`), then tools (help…), then the account (avatar) last
 * Page links are hidden from 600px down: pass the same links into the account menu so they
 * stay reachable. All spacing comes from the layout tokens (--ob-page-gutter, --ob-header-*).
 */
export function AppHeader({
  brand,
  center,
  nav,
  navLabel,
  tools,
  account,
  className,
  ...rest
}: {
  brand: ReactNode;
  center?: ReactNode;
  /** Links to the app's other pages: tertiary L buttons */
  nav?: ReactNode;
  /** Accessible name of the links group */
  navLabel?: string;
  /** Icon tiles such as help, before the account */
  tools?: ReactNode;
  /** The avatar with its menu; always the last item */
  account?: ReactNode;
} & ComponentPropsWithRef<"header">) {
  return (
    <header className={`ob-header${className ? ` ${className}` : ""}`} {...rest}>
      {brand}
      {center && <div className="ob-header__center">{center}</div>}
      <div className="ob-header__end">
        {nav && (
          <nav className="ob-header__nav" aria-label={navLabel}>
            {nav}
          </nav>
        )}
        {tools}
        {account}
      </div>
    </header>
  );
}

/**
 * oblako · Brand — logo + product name, lowercase, tight tracking. Sizes follow the layout
 * tokens: logo 30 / name 25 on wide screens, 28 / 22 on phones (≤600). Each product has its own
 * logo on the shared plate (24×22, radius 3, white sign) — see the kit page «Шапка».
 * To lead home, wrap it in the app's link with `className="ob-brand-link"`.
 */
export function Brand({
  logo,
  name,
  className,
}: {
  /** An <img> or inline <svg>; gets the logo size */
  logo: ReactNode;
  name: ReactNode;
  className?: string;
}) {
  return (
    <span className={`ob-brand${className ? ` ${className}` : ""}`}>
      <span className="ob-brand__logo">{logo}</span>
      <span className="ob-brand__name">{name}</span>
    </span>
  );
}
