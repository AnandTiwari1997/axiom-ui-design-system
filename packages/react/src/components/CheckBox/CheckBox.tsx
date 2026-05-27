import React from "react";
import { Label } from "../Label/Label";
import { Hint } from "../Hint/Hint";
import { Error } from "../Error/Error";

export interface CheckBoxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string;
  indeterminate?: boolean;
  variant?: "default" | "outline";
  size?: "sm" | "md" | "lg";
  accent?: "primary" | "secondary" | "success" | "warning" | "danger" | "info";
}

/**
 * CheckBox Component (AxiomUI v3)
 * Standardized Props: variant, size, accent.
 */
export const CheckBox: React.FC<CheckBoxProps> = ({
  label,
  hint,
  error,
  indeterminate,
  variant = "default",
  size = "md",
  accent = "primary",
  disabled,
  checked,
  className = "",
  id,
  style,
  ...props
}) => {
  const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;
  const isDisabled = !!disabled;
  const isChecked = !!checked;
  const hasError = !!error && !isDisabled;

  const containerClasses = [
    "ax-checkbox",
    `ax-checkbox--size-${size}`,
    `ax-checkbox--variant-${variant}`,
    `ax-checkbox--accent-${accent}`,
    hasError ? "is-error" : "",
    isDisabled ? "is-disabled u-disabled" : "",
    isChecked ? "is-checked" : "",
    indeterminate ? "is-indeterminate" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={containerClasses} htmlFor={checkboxId} style={style}>
      <input
        {...props}
        type="checkbox"
        id={checkboxId}
        className="ax-checkbox__input"
        disabled={isDisabled}
        checked={checked}
        aria-invalid={hasError}
        ref={(el) => {
          if (el) el.indeterminate = !!indeterminate;
        }}
      />
      <div className="ax-checkbox__box">
        {indeterminate ? (
          <div className="ax-checkbox__dash" />
        ) : (
          <svg className="ax-checkbox__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>
      {(label || hint || hasError) && (
        <div className="ax-checkbox__content">
          {label && (
            <Label className="ax-checkbox__label" hasError={hasError} disabled={isDisabled}>
              {label}
            </Label>
          )}
          {hint && <Hint hint={hint} className="ax-checkbox__hint" />}
          <Error error={error} hasError={hasError} showIcon={false} className="ax-checkbox__error" />
        </div>
      )}
    </label>
  );
};
