"use client";

import { useState } from "react";

/**
 * oblako · Avatar — a person's picture with a fallback. The fallback (a mascot picture or
 * initials) shows at once; the photo fades in over it once loaded, and a broken photo
 * just leaves the fallback. A hairline edge keeps white pictures off white tiles.
 * Same as the avatar in the site's header.
 */
export function Avatar({
  src,
  fallback,
  name,
  size = 40,
  className,
}: {
  /** Photo URL from any host; may be empty */
  src?: string | null;
  /** Picture under the photo; without it — initials from name */
  fallback?: string;
  /** Who it is: used for initials and as alt when the avatar stands alone */
  name: string;
  size?: 32 | 40;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [broken, setBroken] = useState(false);
  const photo = src && !broken ? src : null;
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
  return (
    <span
      className={`ob-avatar ob-avatar--${size}${className ? ` ${className}` : ""}`}
      role="img"
      aria-label={name}
    >
      {fallback ? (
        // eslint-disable-next-line @next/next/no-img-element -- the kit doesn't depend on Next
        <img className="ob-avatar__pic" src={fallback} alt="" />
      ) : (
        <span className="ob-avatar__initials" aria-hidden="true">
          {initials}
        </span>
      )}
      {photo && (
        // eslint-disable-next-line @next/next/no-img-element -- avatar from any host
        <img
          className={`ob-avatar__pic ob-avatar__photo${loaded ? " is-loaded" : ""}`}
          src={photo}
          alt=""
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setBroken(true)}
        />
      )}
    </span>
  );
}
