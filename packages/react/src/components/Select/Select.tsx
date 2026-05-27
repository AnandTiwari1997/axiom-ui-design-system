import React, { useState, useRef, useEffect } from "react";
import { Error } from "../Error";
import { Label } from "../Label";
import { Hint } from "../Hint";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  accent?: "primary" | "secondary" | "info" | "warning" | "success" | "danger";
  /** Custom styles for shadow variable injection */
  style?: React.CSSProperties;
  /** Custom class names */
  className?: string;
}

/**
 * Select Component (Axiom-UI v3)
 * Standardized Props: variant, size, accent, style.
 */
export const Select: React.FC<SelectProps> = ({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  label,
  hint,
  error,
  disabled,
  variant = "default",
  size = "md",
  accent = "primary",
  style,
  className,
}) => {
  // Disabled state takes absolute precedence — suppress error when disabled
  const isDisabled = !!disabled;
  const hasError = !!error && !isDisabled;

  const [isOpen, setIsOpen] = useState(false);
  const [internalSelectedValue, setInternalSelectedValue] = useState<string | undefined>(value);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync internal state if prop value changes
  useEffect(() => {
    if (value !== undefined) {
      setInternalSelectedValue(value);
    }
  }, [value]);

  const currentValue = value !== undefined ? value : internalSelectedValue;
  const selectedOption = options.find((opt) => opt.value === currentValue);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = () => {
    if (!disabled) setIsOpen(!isOpen);
  };

  const handleSelect = (option: SelectOption) => {
    if (value === undefined) {
      setInternalSelectedValue(option.value);
    }
    onChange?.(option.value);
    setIsOpen(false);
  };

  const containerClasses = [
    "ax-select",
    `ax-select--variant-${variant}`,
    `ax-select--size-${size}`,
    `ax-select--accent-${accent}`,
    isOpen ? "is-opened" : "",
    hasError ? "is-error" : "",
    isDisabled ? "is-disabled u-disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const selectId = useRef(`select-${Math.random().toString(36).substr(2, 9)}`).current;
  const labelId = `${selectId}-label`;
  const listboxId = `${selectId}-listbox`;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    switch (e.key) {
      case "Enter":
      case " ":
        e.preventDefault();
        setIsOpen(!isOpen);
        break;
      case "Escape":
        setIsOpen(false);
        break;
      case "ArrowDown":
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          // Focus first option or next option logic could be added here
          // For now, just ensuring it opens
        }
        break;
      case "ArrowUp":
        e.preventDefault();
        if (isOpen) {
          // Navigation logic
        }
        break;
    }
  };

  return (
    <div className={containerClasses} ref={containerRef} style={style}>
      {/* 1. Label */}
      {label && (
        <Label id={labelId} hasError={hasError} disabled={isDisabled} className="ax-select__label">
          {label}
        </Label>
      )}

      {/* 2. Field Anchor (Trigger + Menu) */}
      <div className="ax-select__field">
        <div
          className="ax-select__trigger"
          onClick={handleToggle}
          tabIndex={disabled ? -1 : 0}
          onKeyDown={handleKeyDown}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby={label ? labelId : undefined}
          aria-controls={listboxId}
          aria-disabled={disabled}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined}
        >
          <span className={`ax-select__value ${!selectedOption ? "is-placeholder" : ""}`}>{selectedOption ? selectedOption.label : placeholder}</span>
          <span className="ax-select__icon" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </div>

        <div id={listboxId} className="ax-select__menu" role="listbox" aria-labelledby={label ? labelId : undefined}>
          {options.map((option) => (
            <div
              key={option.value}
              className={`ax-select__option ${option.value === currentValue ? "is-selected" : ""}`}
              onClick={() => handleSelect(option)}
              role="option"
              aria-selected={option.value === currentValue}
              tabIndex={-1}
            >
              <span>{option.label}</span>
              {option.value === currentValue && (
                <svg className="ax-select__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Messages */}
      {hint && !hasError && <Hint id={`${selectId}-hint`} className="ax-select__hint" hint={hint} />}

      <Error id={`${selectId}-error`} error={error} hasError={hasError} className="ax-select__error" />
    </div>
  );
};
