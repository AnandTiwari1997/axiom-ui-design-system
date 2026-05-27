import React from "react";
import clsx from "clsx";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children?: React.ReactNode;
  hasError?: boolean;
  disabled?: boolean;
}

export const Label: React.FC<LabelProps> = ({ children, hasError, disabled, className, ...props }) => {
  if (!children) return null;

  return (
    <label className={clsx("u-label", hasError && "is-error", disabled && "is-disabled", className)} {...props}>
      {children}
    </label>
  );
};
