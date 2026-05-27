import React from "react";

export interface ChipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClick"> {
  label: string;
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  accent?: "primary" | "secondary" | "success" | "warning" | "error" | "danger" | "info";
  disabled?: boolean;
  selected?: boolean;
  error?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  onClick?: () => void;
}

/**
 * Chip Component (AxiomUI v3)
 * A compact element that represents an input, attribute, or action.
 */
export const Chip: React.FC<ChipProps> = ({
  label,
  variant = "default",
  size = "md",
  accent,
  disabled = false,
  selected = false,
  error = false,
  leadingIcon,
  trailingIcon,
  onClick,
  className = "",
  style,
  ...rest
}) => {
  const baseClass = "ax-chip";
  const bemAccent = accent === "error" ? "danger" : accent;

  const classes = [
    baseClass,
    `${baseClass}--variant-${variant}`,
    `${baseClass}--size-${size}`,
    bemAccent ? `${baseClass}--accent-${bemAccent}` : "",
    disabled ? "is-disabled u-disabled" : "",
    selected ? "is-selected" : "",
    error ? "is-error" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      onClick={disabled ? undefined : onClick}
      style={style}
      role={onClick ? "button" : "status"}
      tabIndex={disabled ? -1 : 0}
      {...rest}
    >
      {leadingIcon && <span className="ax-chip__icon ax-chip__icon--start">{leadingIcon}</span>}
      <span className="ax-chip__label">{label}</span>
      {trailingIcon && <span className="ax-chip__icon ax-chip__icon--end">{trailingIcon}</span>}
    </div>
  );
};
