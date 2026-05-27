import React from "react";
import { clsx } from "clsx";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Image source URL */
  src?: string;
  /** Name for generating initials if src is missing */
  name?: string;
  /** Sizing scale */
  size?: "sm" | "md" | "lg";
  /** Visual treatment variant */
  variant?: "default" | "outline" | "ghost";
  /** Semantic color palette */
  accent?: "primary" | "secondary";
  /** Status indicator */
  status?: "online" | "busy" | "away" | "offline";
  /** Whether the component is disabled */
  disabled?: boolean;
  /** Whether the avatar should show interaction feedback (hover/focus/active) */
  isInteractive?: boolean;
}

/**
 * Avatar Component
 *
 * A visual representation of a user or entity.
 * Supports images, initials, and status badges.
 */
export const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  size = "md",
  variant = "default",
  accent = "primary",
  status,
  disabled = false,
  className,
  isInteractive,
  onClick,
  style,
  ...rest
}) => {
  const getInitials = (userName?: string) => {
    if (!userName) return "";
    const parts = userName.split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  const initials = getInitials(name);
  const shouldBeInteractive = !disabled && (isInteractive || !!onClick);

  return (
    <div
      className={clsx(
        "ax-avatar",
        `ax-avatar--size-${size}`,
        `ax-avatar--variant-${variant}`,
        `ax-avatar--accent-${accent}`,
        status && `ax-avatar--status-${status}`,
        shouldBeInteractive && "is-interactive",
        disabled && "is-disabled u-disabled",
        className,
      )}
      onClick={disabled ? undefined : onClick}
      role={shouldBeInteractive ? "button" : "img"}
      tabIndex={shouldBeInteractive && !disabled ? 0 : -1}
      aria-label={name || "User avatar"}
      aria-disabled={disabled}
      style={style}
      {...rest}
    >
      {src ? (
        <img src={src} alt={name || "Avatar"} className="ax-avatar__image" />
      ) : (
        <span className="ax-avatar__initials">{initials}</span>
      )}

      {status && <span className="ax-avatar__badge" aria-hidden="true" />}
    </div>
  );
};

