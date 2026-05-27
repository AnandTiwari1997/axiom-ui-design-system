import React from "react";

export interface IconProps extends React.ComponentPropsWithoutRef<"svg"> {
  size?: number | string;
  variant?: "default" | "outline";
  accent?: "primary" | "secondary" | "success" | "warn" | "info" | "danger";
  children?: React.ReactNode;
}

const SIZE_MAP: Record<string, number> = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
};

/**
 * Icon Primitive (@axiom-ui/icons-react)
 * Base wrapper for all dedicated icon components.
 */
export function Icon({ size = 24, variant = "outline", accent = "primary", children, className = "", fill, stroke, ...props }: IconProps) {
  const isDisabled = (props as any).disabled;
  const classes = ["ax-icon", `ax-icon--accent-${accent}`, `ax-icon--variant-${variant}`, `ax-icon--size-${size}`, isDisabled ? "ax-icon--disabled" : "", className].filter(Boolean).join(" ");

  // Map token strings (sm, md, etc.) to numbers
  const finalSize = typeof size === "string" && size in SIZE_MAP ? SIZE_MAP[size] : size;

  return (
    <svg viewBox="0 0 24 24" className={classes} {...props}>
      {children}
    </svg>
  );
}
