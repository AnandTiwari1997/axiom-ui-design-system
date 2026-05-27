import React from "react";
import { Label } from "../Label";
import { Hint } from "../Hint";
import { Error } from "../Error";

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string;
  accent?: "primary" | "secondary" | "success" | "warning" | "danger" | "info";
  size?: "sm" | "md" | "lg";
  variant?: "default" | "outline";
}

/**
 * Switch Component (AxiomUI v2.0)
 * A compact binary control for toggling options on/off.
 */
export const Switch: React.FC<SwitchProps> = ({ label, hint, error, accent = "primary", size = "md", variant = "default", className, disabled, checked, id, style, ...props }) => {
  const switchId = id || `switch-${Math.random().toString(36).substr(2, 9)}`;
  const isDisabled = !!disabled;
  const hasError = !!error && !isDisabled;

  const containerClasses = [
    "ax-switch",
    `ax-switch--size-${size}`,
    `ax-switch--accent-${accent}`,
    `ax-switch--variant-${variant}`,
    hasError ? "is-error" : "",
    isDisabled ? "is-disabled u-disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={containerClasses} htmlFor={switchId} style={style}>
      <div className="ax-switch__container">
        <input
          {...props}
          type="checkbox"
          id={switchId}
          className="ax-switch__input"
          disabled={isDisabled}
          checked={checked}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${switchId}-error` : hint ? `${switchId}-hint` : undefined}
          role="switch"
          aria-checked={checked}
        />
        <div className="ax-switch__track" />
        <div className="ax-switch__thumb" />
      </div>

      {(label || hint || hasError) && (
        <div className="ax-switch__content">
          {label && (
            <Label id={`${switchId}-label`} className="ax-switch__label" hasError={hasError} disabled={isDisabled}>
              {label}
            </Label>
          )}
          {hint && <Hint id={`${switchId}-hint`} hint={hint} className="ax-switch__hint" />}
          <Error id={`${switchId}-error`} error={error} hasError={hasError} className="ax-switch__error" showIcon={false} />
        </div>
      )}
    </label>
  );
};
