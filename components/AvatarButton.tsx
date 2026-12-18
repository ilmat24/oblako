"use client";

import type { ComponentPropsWithRef } from "react";

import { Avatar } from "./Avatar";
import { IconButton } from "./IconButton";

/**
 * oblako · AvatarButton — the account button in the header: a tile L 48 with Avatar 40
 * inside on a 4px inset, focus and hover as IconButton tile. Goes into AppHeader `account`,
 * usually as a Menu trigger:
 *   <Menu label="Аккаунт" trigger={(p) => <AvatarButton {...p} name={user.name} src={user.photo} />}>
 */
export function AvatarButton({
  name,
  src,
  fallback,
  label,
  className,
  ...rest
}: {
  /** Who is logged in: initials and the default label */
  name: string;
  /** Photo URL; may be empty */
  src?: string | null;
  /** Picture under the photo; without it — initials */
  fallback?: string;
  /** For screen readers; default «Аккаунт: name» */
  label?: string;
} & Omit<ComponentPropsWithRef<"button">, "children">) {
  return (
    <IconButton
      label={label ?? `Аккаунт: ${name}`}
      className={`ob-avatar-btn${className ? ` ${className}` : ""}`}
      {...rest}
    >
      <Avatar name={name} src={src} fallback={fallback} />
    </IconButton>
  );
}
