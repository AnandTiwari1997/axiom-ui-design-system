import React from "react";
import { Label } from "../Label/Label";
import { Hint } from "../Hint/Hint";
import { Error } from "../Error/Error";

export interface RadioButtonProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string;
  variant?: "default" | "outline";
  accent?: "primary" | "secondary" | "success" | "warning" | "danger" | "info";
  size?: "sm" | "md" | "lg";
}

/**
 * RadioButton Component (AxiomUI v3)
 * A selection control that allows users to select a single option from a set.
 * Leveraging global Label, Hint, and Error elements.
 */
export const RadioButton: React.FC<RadioButtonProps> = ({ label, hint, error, variant = "default", accent = "primary", size = "md", disabled, checked, className = "", id, style, ...props }) => {
  const radioId = id || `radio-${Math.random().toString(36).substr(2, 9)}`;
  const isDisabled = !!disabled;
  const isChecked = !!checked;
  const hasError = !!error && !isDisabled;

  const containerClasses = [
    "ax-radio",
    `ax-radio--size-${size}`,
    `ax-radio--variant-${variant}`,
    `ax-radio--accent-${accent}`,
    hasError ? "is-error" : "",
    isDisabled ? "is-disabled u-disabled" : "",
    isChecked ? "is-checked" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={containerClasses} htmlFor={radioId} style={style}>
      <input {...props} type="radio" id={radioId} className="ax-radio__input" disabled={isDisabled} checked={checked} aria-invalid={hasError} />
      <div className="ax-radio__control">
        <div className="ax-radio__dot" />
      </div>
      {(label || hint || hasError) && (
        <div className="ax-radio__content">
          {label && (
            <Label className="ax-radio__label" hasError={hasError} disabled={isDisabled}>
              {label}
            </Label>
          )}
          {hint && <Hint hint={hint} className="ax-radio__hint" />}
          <Error error={error} hasError={hasError} showIcon={false} className="ax-radio__error" />
        </div>
      )}
    </label>
  );
};
