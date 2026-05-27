import React from "react";
import clsx from "clsx";
import { Hint } from "../Hint";
import { Error } from "../Error";
import { Label } from "../Label";
// Legacy CSS and utilities removed for v3 Core Migration

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string;
  variant?: "default" | "ghost";
  size?: "sm" | "md" | "lg";
  accent?: "primary" | "secondary" | "info" | "warning" | "success" | "danger";
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  multiline?: boolean;
  rows?: number;
}

/**
 * Input Component (AxiomUI v1.5)
 * Standardized Props: variant, size, accent.
 */
export const Input: React.FC<InputProps> = ({
  label,
  hint,
  error,
  variant = "default",
  size = "md",
  accent = "primary",
  leadingIcon,
  trailingIcon,
  multiline = false,
  rows = 3,
  id,
  className = "",
  style,
  ...props
}) => {
  const fieldId = id ?? `ax-input-${Math.random().toString(36).slice(2, 7)}`;

  // Disabled state takes absolute precedence — suppress error when disabled
  const isDisabled = !!props.disabled;
  const hasError = !!error && !isDisabled;

  // The container manages semantic states and accent colors
  const containerClasses = [
    "ax-input",
    `ax-input--accent-${accent}`,
    `ax-input--variant-${variant}`,
    `ax-input--size-${size}`,
    hasError ? "is-error" : "",
    isDisabled ? "is-disabled u-disabled" : "",
    props.readOnly ? "is-read-only" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const wrapClasses = ["ax-input__container", leadingIcon ? "ax-input__container--leading" : "", trailingIcon ? "ax-input__container--trailing" : ""].filter(Boolean).join(" ");

  const inputClasses = ["ax-input__field"].filter(Boolean).join(" ");

  const InputElement = multiline ? "textarea" : "input";

  return (
    <div className={containerClasses} style={style}>
      {label && (
        <Label htmlFor={fieldId} hasError={hasError} disabled={isDisabled} className="ax-input__label">
          {label}
        </Label>
      )}

      <div className={wrapClasses}>
        {leadingIcon && <span className="ax-input__icon--leading">{leadingIcon}</span>}

        <InputElement
          {...(props as any)}
          id={fieldId}
          className={inputClasses}
          disabled={props.disabled}
          rows={multiline ? rows : undefined}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
        />

        {trailingIcon && <span className="ax-input__icon--trailing">{trailingIcon}</span>}
      </div>

      {hint && !hasError && <Hint id={`${fieldId}-hint`} className="ax-input__hint" hint={hint} />}

      <Error id={`${fieldId}-error`} error={error} hasError={hasError} className="ax-input__error" />
    </div>
  );
};
