import React from "react";
import { clsx } from "clsx";
import { Error } from "../Error";
import { Label } from "../Label";
import { Hint } from "../Hint";

export interface SpinnerProps {
  /** Component size */
  size?: "sm" | "md" | "lg";
  /** Semantic color accent */
  accent?: "primary" | "secondary" | "success" | "warning" | "danger" | "info";
  /** Primary label text */
  label?: string;
  /** Secondary hint text */
  hint?: string;
  /** Whether the component is disabled */
  disabled?: boolean;
  /** Custom class names */
  className?: string;
  /** Custom styles for shadow variable injection */
  style?: React.CSSProperties;
  error?: string;
}

/**
 * Spinner Component (Axiom-UI v3)
 *
 * An architectural indicator for indeterminate loading states.
 * Follows the 1px Stroke Mandate and utilizes the 7-file CSS structure.
 */
export const Spinner: React.FC<SpinnerProps> = ({ size = "md", accent = "primary", label, hint, disabled = false, className, error, style }) => {
  // Disabled state takes absolute precedence — suppress error when disabled
  const isDisabled = !!disabled;
  const hasError = !!error && !isDisabled;
  return (
    <div
      className={clsx("ax-spinner", `ax-spinner--size-${size}`, `ax-spinner--accent-${accent}`, isDisabled && "is-disabled u-disabled", hasError && "is-error", className)}
      style={style}
      aria-live="polite"
      aria-busy="true"
    >
      <Label hasError={hasError} disabled={isDisabled} className="ax-spinner__label">
        {label}
      </Label>
      <div className="ax-spinner__visual">
        <svg className="ax-spinner__svg" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
          <circle className="ax-spinner__circle" cx="16" cy="16" r="14" />
          <circle className="ax-spinner__arc" cx="16" cy="16" r="14" />
        </svg>
      </div>

      {(label || hint) && (
        <div className="ax-spinner__content">
          {hint && !hasError && <Hint className="ax-spinner__hint" hint={hint} />}
          {hasError && <span className="ax-spinner__error">{hint}</span>}
        </div>
      )}

      <Error error={error} hasError={hasError} className="ax-spinner__error" />
    </div>
  );
};
