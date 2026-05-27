import React, { useState, useCallback } from "react";
import { clsx } from "clsx";
import { Label } from "../Label/Label";
import { Hint } from "../Hint/Hint";
import { Error } from "../Error/Error";

export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "onChange" | "value" | "defaultValue"> {
  /** Label for the slider */
  label?: string;
  /** Current value of the slider */
  value?: number;
  /** Default value for uncontrolled usage */
  defaultValue?: number;
  /** Minimum value */
  min?: number;
  /** Maximum value */
  max?: number;
  /** Step increment */
  step?: number;
  /** Visual variant */
  variant?: "default" | "outline";
  /** Semantic color accent */
  accent?: "primary" | "secondary" | "success" | "warning" | "danger" | "info";
  /** Component size */
  size?: "sm" | "md" | "lg";
  /** Whether the component is disabled */
  disabled?: boolean;
  /** Error message */
  error?: string;
  /** Hint or description text */
  hint?: string;
  /** Suffix for the value display (e.g. %) */
  valueSuffix?: string;
  /** Callback when value changes */
  onChange?: (value: number) => void;
  /** Custom class names */
  className?: string;
}

/**
 * Slider Component (AxiomUI v3)
 *
 * An interactive control that allows users to select a value from a range.
 * Follows the AxiomUI design system standards.
 */
export const Slider: React.FC<SliderProps> = ({
  label,
  value: controlledValue,
  defaultValue = 0,
  min = 0,
  max = 100,
  step = 1,
  variant = "default",
  accent = "primary",
  size = "md",
  disabled = false,
  error,
  hint,
  valueSuffix = "",
  onChange,
  className,
  style,
  ...props
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const currentValue = isControlled ? controlledValue : internalValue;

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = Number(e.target.value);
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onChange?.(newValue);
    },
    [isControlled, onChange],
  );

  const percentage = ((currentValue - min) / (max - min)) * 100;
  const isDisabled = !!disabled;
  const hasError = !!error && !isDisabled;

  return (
    <div
      style={style}
      className={clsx(
        "ax-slider",
        `ax-slider--variant-${variant}`,
        `ax-slider--size-${size}`,
        `ax-slider--accent-${accent}`,
        isDisabled && "ax-slider--disabled is-disabled u-disabled",
        hasError && "ax-slider--error is-error",
        className,
      )}
    >
      {(label || currentValue !== undefined) && (
        <div className="ax-slider__header">
          {label && (
            <Label className="ax-slider__label" hasError={hasError} disabled={isDisabled}>
              {label}
            </Label>
          )}
          <span className="ax-slider__value">
            {currentValue}
            {valueSuffix}
          </span>
        </div>
      )}

      <div className="ax-slider__control-wrapper">
        <div className="ax-slider__track" />
        <div className="ax-slider__fill" style={{ width: `${percentage}%` }} />
        <div className="ax-slider__thumb" style={{ left: `${percentage}%` }} />
        <div className="ax-slider__tooltip" style={{ left: `${percentage}%` }}>
          {currentValue}
          {valueSuffix}
        </div>
        <input {...props} type="range" min={min} max={max} step={step} value={currentValue} onChange={handleChange} disabled={isDisabled} className="ax-slider__input" aria-label={label} />
      </div>

      {(hint || hasError) && (
        <div className="ax-slider__footer">
          {hint && !hasError && <Hint hint={hint} className="ax-slider__hint" />}
          <Error error={error} hasError={hasError} showIcon={false} className="ax-slider__error" />
        </div>
      )}
    </div>
  );
};
