import React from "react";
import { clsx } from "clsx";
import { Label } from "../Label/Label";
import { Hint } from "../Hint/Hint";
import { Error } from "../Error/Error";

export interface ProgressBarProps {
  /** Label for the progress bar */
  label?: string;
  /** Current value (0 to max) */
  value?: number;
  /** Maximum value (default: 100) */
  max?: number;
  /** Visual variant */
  variant?: "default" | "outline" | "ghost";
  /** Semantic color accent */
  accent?: "primary" | "secondary" | "success" | "warning" | "danger" | "info";
  /** Component size */
  size?: "sm" | "md" | "lg";
  /** Whether the task is indeterminate */
  indeterminate?: boolean;
  /** Optional icon to display in the header */
  icon?: React.ReactNode;
  /** Whether the component is disabled */
  disabled?: boolean;
  /** Error message */
  error?: string;
  /** Hint or description text */
  hint?: string;
  /** Suffix for the value display (e.g. %) */
  valueSuffix?: string;
  /** Whether to automatically transition to success state at 100% */
  autoSuccess?: boolean;
  /** Custom class names */
  className?: string;
  /** Custom style overrides (useful for Tier 2 custom variables) */
  style?: React.CSSProperties;
}

/**
 * Progress Bar Component
 *
 * A visual indicator of task completion or process status.
 * Follows the AxiomUI design system standards.
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({
  label,
  value = 0,
  max = 100,
  variant = "default",
  accent = "primary",
  size = "md",
  indeterminate = false,
  icon,
  autoSuccess = false,
  disabled = false,
  error,
  hint,
  valueSuffix = "",
  className,
  style,
}) => {
  const isError = !!error;
  const isIndeterminate = indeterminate && !disabled && !isError;

  // Calculate percentage, capped between 0 and 100
  const percentage = isIndeterminate ? 100 : Math.min(Math.max((value / max) * 100, 0), 100);

  const isAutoSuccess = autoSuccess && percentage === 100 && !isError && !isIndeterminate;

  // Effective accent and icon based on logic
  const effectiveAccent = isError ? "danger" : isAutoSuccess ? "success" : accent;

  const renderIcon = () => {
    if (isError) {
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      );
    }
    if (isAutoSuccess) {
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="12" cy="12" r="10" />
          <polyline points="16 9 10 15 8 13" />
        </svg>
      );
    }
    return icon;
  };

  const effectiveIcon = renderIcon();

  return (
    <div
      style={style}
      className={clsx(
        "ax-progress-bar",
        `ax-progress-bar--variant-${variant}`,
        `ax-progress-bar--size-${size}`,
        `ax-progress-bar--accent-${effectiveAccent}`,
        indeterminate && "is-indeterminate",
        disabled && "is-disabled u-disabled",
        error && "is-error",
        className,
      )}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={isIndeterminate ? undefined : value}
      aria-label={label}
    >
      {(label || (!isIndeterminate && value !== undefined) || effectiveIcon) && (
        <div className="ax-progress-bar__header">
          <div className="ax-progress-bar__label-group">
            {label && (
              <Label className="ax-progress-bar__label" hasError={isError} disabled={disabled}>
                <>
                  {label}
                  {effectiveIcon && <span className="ax-progress-bar__icon">{effectiveIcon}</span>}
                </>
              </Label>
            )}
          </div>
          {!isIndeterminate && (
            <span className="ax-progress-bar__value">
              {Math.round(percentage)}
              {valueSuffix}
            </span>
          )}
        </div>
      )}

      <div className="ax-progress-bar__track">
        <div className="ax-progress-bar__fill" style={{ width: `${percentage}%` }} />
      </div>

      {(hint || error) && (
        <div className="ax-progress-bar__footer">
          {error && <Error error={error} hasError={isError} showIcon={false} className="ax-progress-bar__error" />}
          {hint && !error && <Hint hint={hint} className="ax-progress-bar__hint" />}
        </div>
      )}
    </div>
  );
};
