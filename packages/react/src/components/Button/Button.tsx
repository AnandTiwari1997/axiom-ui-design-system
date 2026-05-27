import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  accent?: "primary" | "secondary" | "success" | "info" | "danger" | "warning";
  size?: "sm" | "md" | "lg";
  fx?: "scale" | "ripple-center" | "ripple-point" | "pulse-wave" | "pulse-line" | "none";
  loading?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

/**
 * Button Component (AxiomUI v1.5)
 * Standardized Props: variant, size, accent.
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "default",
  accent = "primary",
  size = "md",
  fx = "none",
  loading = false,
  leadingIcon,
  trailingIcon,
  className = "",
  disabled,
  ...props
}) => {
  const classes = [
    "ax-btn",
    `ax-btn--variant-${variant}`,
    `ax-btn--accent-${accent}`,
    `ax-btn--size-${size}`,
    loading ? "is-loading" : "",
    fx !== "none" ? `ax-fx-${fx}` : "",
    disabled && "is-disabled u-disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classes} disabled={disabled || loading} aria-busy={loading} {...props}>
      {/* Content Wrapper */}
      <span className="ax-btn__content">
        {loading ? (
          <span className="ax-btn__icon ax-btn__icon--loading">
            <svg className="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="2" strokeOpacity="0.25" />
              <path d="M8 1a7 7 0 0 1 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
        ) : (
          <>
            {/* Leading Icon */}
            {leadingIcon && <span className="ax-btn__icon">{leadingIcon}</span>}

            {/* Label */}
            {children && <span className="ax-btn__label">{children}</span>}

            {/* Trailing Icon */}
            {trailingIcon && <span className="ax-btn__icon">{trailingIcon}</span>}
          </>
        )}
      </span>
    </button>
  );
};
