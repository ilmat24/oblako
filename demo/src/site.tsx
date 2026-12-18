/* Small pieces of the host site the demo borrows: icons, wrappers and a
 * stand-in for the certificate preview (the real artwork is not public). */
import type { CSSProperties, ReactNode } from "react";

import { GlassIcons, Icon, Segmented as ObSegmented } from "oblako";

const SPARKLE =
  "M11.2169 5.76513C11.3141 5.50231 11.6859 5.50231 11.7831 5.76513L12.6173 8.01944C13.0224 9.11432 13.8857 9.97756 14.9806 10.3827L17.2349 11.2169C17.4977 11.3141 17.4977 11.6859 17.2349 11.7831L14.9806 12.6173C13.8857 13.0224 13.0224 13.8857 12.6173 14.9806L11.7831 17.2349C11.6859 17.4977 11.3141 17.4977 11.2169 17.2349L10.3827 14.9806C9.97756 13.8857 9.11432 13.0224 8.01944 12.6173L5.76513 11.7831C5.50231 11.6859 5.50231 11.3141 5.76513 11.2169L8.01944 10.3827C9.11432 9.97756 9.97756 9.11432 10.3827 8.01944L11.2169 5.76513Z";

type Kind = "cert" | "gift";
export type GiftStyleId = "newyear" | "pixel" | "window" | "stickers" | "rocket";
export const sampleGift = (_lang: string) => ({});

export const CERT_WIDTH = 1684;
export const CERT_HEIGHT = 1196;

const TINT: Record<string, string> = {
  newyear: "#3380FC", pixel: "#775BDA", window: "#39C99A", stickers: "#FB923C", rocket: "#E0567A",
};

/** Stand-in for the real certificate canvas: a tinted sheet. */
export function Certificate({
  options, style, label,
}: {
  options: { styleId?: string };
  pixelWidth?: number;
  label?: string;
  errorText?: string;
  style?: CSSProperties;
}) {
  const c = TINT[options.styleId ?? ""] ?? "#3380FC";
  return (
    <div
      role="img"
      aria-label={label}
      style={{
        aspectRatio: `${CERT_WIDTH} / ${CERT_HEIGHT}`, width: "100%", borderRadius: 4,
        background: `linear-gradient(135deg, ${c}, ${c}99)`, ...style,
      }}
    />
  );
}

export const logoImg = {
  src: "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 22"><rect width="24" height="22" rx="3" fill="#3380FC"/><path d="M7 15h10a3 3 0 0 0 0-6 4 4 0 0 0-7.6-1A3.5 3.5 0 0 0 7 15Z" fill="#fff"/></svg>',
  ),
};

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  wide,
  className,
}: {
  label: string;
  value: T;
  options: { value: T; label: string; icon?: ReactNode }[];
  onChange: (v: T) => void;
  wide?: boolean;
  className?: string;
}) {
  return (
    <ObSegmented
      label={label}
      value={value}
      options={options}
      onChange={onChange}
      wide={wide}
      variant={className?.includes("segmented--floating") ? "floating" : "default"}
    />
  );
}

export function Chips<T extends string>({
  label,
  value,
  options,
  onChange,
  size = "m",
}: {
  label: string;
  value: T;
  options: [T, string][];
  onChange: (v: T) => void;
  /** L in the filter row (next to the L search and buttons) */
  size?: "m" | "l";
}) {
  return (
    <ObSegmented
      className="stats__chips"
      size={size}
      label={label}
      value={value}
      options={options.map(([v, text]) => ({ value: v, label: text }))}
      onChange={onChange}
    />
  );
}


export function StatsIcon() {
  return <Icon name="stats" size={20} />;
}

export function GlobeIcon() {
  return <Icon name="globe" className="lang-select__icon" />;
}

export function ChevronIcon() {
  return <Icon name="chevronDown" className="lang-select__chevron" />;
}

export function KindIcon({ kind, title }: { kind: Kind | "all"; title?: string }) {
  return (
    <span
      className={`stats__kind-icon stats__kind-icon--${kind}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {kind !== "gift" && <CapIcon />}
      {kind !== "cert" && <GiftIcon />}
    </span>
  );
}


export function EditorIcon() {
  return <Icon name="edit" size={20} />;
}

export function TrashIcon() {
  return GlassIcons.trash;
}

export function MegaphoneIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <g transform="rotate(-14 10.9 12.9)">
        <path
          fill="#775BDA"
          d="M5.73 13.41h3.75l.96 5.19c.19 1.01-.58 1.93-1.6 1.93h-.54c-.78 0-1.45-.55-1.6-1.31l-.97-5.81Z"
        />
        <path
          fill="#A38BFA"
          d="M5.16 8.67h2.55a9.9 9.9 0 0 0 4.93-1.31l3.64-2.09a1.1 1.1 0 0 1 1.65.95v11.6a1.1 1.1 0 0 1-1.65.95l-3.64-2.09a9.9 9.9 0 0 0-4.93-1.31H5.16a3.02 3.02 0 0 1-3.02-3.02v-.66a3.02 3.02 0 0 1 3.02-3.02Z"
        />
        <rect
          x="15.45"
          y="5.11"
          width="2.71"
          height="13.82"
          rx="1.355"
          fill="#8064E7"
        />
        <path
          d="M5.48 11.39v1.24"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
      <path
        fill="#FB923C"
        transform="translate(15.15 1.95) scale(.47)"
        d="M11.2169 5.76513C11.3141 5.50231 11.6859 5.50231 11.7831 5.76513L12.6173 8.01944C13.0224 9.11432 13.8857 9.97756 14.9806 10.3827L17.2349 11.2169C17.4977 11.3141 17.4977 11.6859 17.2349 11.7831L14.9806 12.6173C13.8857 13.0224 13.0224 13.8857 12.6173 14.9806L11.7831 17.2349C11.6859 17.4977 11.3141 17.4977 11.2169 17.2349L10.3827 14.9806C9.97756 13.8857 9.11432 13.0224 8.01944 12.6173L5.76513 11.7831C5.50231 11.6859 5.50231 11.3141 5.76513 11.2169L8.01944 10.3827C9.11432 9.97756 9.97756 9.11432 10.3827 8.01944L11.2169 5.76513Z"
      />
    </svg>
  );
}

export function CallGestureIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#39C99A"
        d="M9.69 19.45v-1.33c-2.26-1.13-3.87-2.73-5.01-4.81L2.37 8.82a1.66 1.66 0 0 1 2.82-1.72l2.53 3.47V9.45c0-1.24.9-2.12 2.05-2.12.79 0 1.46.38 1.78 1.05.39-.57 1.07-.89 1.83-.85.93.05 1.56.63 1.82 1.39.48-.42 1.05-.57 1.67-.47l2.12-4.91a1.68 1.68 0 0 1 3.18 1.06l-1.68 7.07c-.58 2.78-1.89 4.78-4.19 6.17v1.61H9.69Z"
      />
      <path
        d="M11.52 9.32v1.96m3.45-1.46v1.74"
        fill="none"
        stroke="#1D896C"
        strokeWidth="1.03"
        strokeLinecap="round"
        opacity=".76"
      />
      <rect x="8.97" y="18.02" width="8.08" height="3.78" rx="1.48" fill="#3380FC" />
    </svg>
  );
}

export function QuestionIcon() {
  return <Icon name="help" size={20} />;
}

export function SlackIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 54 54" aria-hidden="true">
      <path
        fill="#36C5F0"
        d="M19.7 0a5.4 5.4 0 0 0 0 10.8h5.4V5.4A5.4 5.4 0 0 0 19.7 0m0 14.4H5.4a5.4 5.4 0 0 0 0 10.8h14.3a5.4 5.4 0 0 0 0-10.8"
      />
      <path
        fill="#2EB67D"
        d="M54 19.8a5.4 5.4 0 0 0-10.8 0v5.4h5.4a5.4 5.4 0 0 0 5.4-5.4m-14.4 0V5.4a5.4 5.4 0 0 0-10.8 0v14.4a5.4 5.4 0 0 0 10.8 0"
      />
      <path
        fill="#ECB22E"
        d="M34.2 54a5.4 5.4 0 0 0 0-10.8h-5.4v5.4a5.4 5.4 0 0 0 5.4 5.4m0-14.4h14.4a5.4 5.4 0 0 0 0-10.8H34.2a5.4 5.4 0 0 0 0 10.8"
      />
      <path
        fill="#E01E5A"
        d="M0 34.2a5.4 5.4 0 0 0 10.8 0v-5.4H5.4A5.4 5.4 0 0 0 0 34.2m14.4 0v14.4a5.4 5.4 0 0 0 10.8 0V34.2a5.4 5.4 0 0 0-10.8 0"
      />
    </svg>
  );
}

export function CapIcon() {
  return (
    <span className="kind-icon__tilt">
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="#39C99A"
          d="M5.75 12.25 10.65 14.6a2.45 2.45 0 0 0 2.2 0l4.9-2.35v4.3c0 .56-.28 1.08-.73 1.41a8.9 8.9 0 0 1-10.54 0 1.73 1.73 0 0 1-.73-1.41v-4.3Z"
        />
        <path
          fill="#3380FC"
          d="M19.65 9.1h1.7v3.86l.73 2.16a.63.63 0 0 1-.6.83h-1.95a.63.63 0 0 1-.6-.83l.72-2.16V9.1Z"
        />
        <path
          fill="#3380FC"
          d="M2.36 7.94 10.93 3.8a1.9 1.9 0 0 1 1.64 0l8.57 4.14a.74.74 0 0 1 0 1.33l-8.57 4.14a1.9 1.9 0 0 1-1.64 0L2.36 9.27a.74.74 0 0 1 0-1.33Z"
        />
        <path fill="#fff" transform="translate(5.08 1.9) scale(.58)" d={SPARKLE} />
      </svg>
    </span>
  );
}

export function GiftIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#FB923C"
        d="M4 10.75h16v7.5A2.75 2.75 0 0 1 17.25 21H6.75A2.75 2.75 0 0 1 4 18.25v-7.5Z"
      />
      <g className="kind-icon__lid">
        <path
          fill="none"
          stroke="#A38BFA"
          strokeWidth="1.75"
          strokeLinejoin="round"
          d="M12 8.5c-1.6 0-5.8-.2-5.8-3 0-1.3.9-2.1 2.05-2.1 1.77 0 2.98 2.13 3.75 5.1Zm0 0c1.6 0 5.8-.2 5.8-3 0-1.3-.9-2.1-2.05-2.1-1.77 0-2.98 2.13-3.75 5.1Z"
        />
        <rect x="2.5" y="8" width="19" height="3.75" rx="1.5" fill="#A38BFA" />
      </g>
      <path fill="#fff" transform="translate(5.1 9.4) scale(.6)" d={SPARKLE} />
    </svg>
  );
}

export function Chevron({ dir }: { dir: "left" | "right" }) {
  return <Icon name={dir === "right" ? "chevronRight" : "chevronLeft"} />;
}

export function CheckIcon() {
  return <Icon name="check" className="account__check" />;
}

