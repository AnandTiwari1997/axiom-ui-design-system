import React from "react";

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  accent?: "primary" | "secondary" | "success" | "info" | "danger" | "warning";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  /** Required for accessibility — describes the button's action */
  "aria-label": string;
  children: React.ReactNode;
}

/**
 * IconButton Component (AxiomUI v1.5)
 * Standardized Props: variant, size, accent.
 */
export const IconButton: React.FC<IconButtonProps> = ({ children, variant = "default", accent = "primary", size = "md", loading = false, className = "", disabled, ...props }) => {
  const classes = [
    "ax-icon-btn",
    `ax-icon-btn--variant-${variant}`,
    `ax-icon-btn--accent-${accent}`,
    `ax-icon-btn--size-${size}`,
    loading ? "is-loading" : "",
    disabled && "is-disabled u-disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classes} disabled={disabled || loading} aria-busy={loading} {...props}>
      {loading ? (
        <svg className="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="2" strokeOpacity="0.25" />
          <path d="M8 1a7 7 0 0 1 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ) : (
        children
      )}
    </button>
  );
};
