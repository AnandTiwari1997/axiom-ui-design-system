import React from "react";
import { clsx } from "clsx";

export interface HintProps {
  hint?: React.ReactNode;
  className?: string;
  id?: string;
}

export const Hint: React.FC<HintProps> = ({ hint, className, id }) => {
  if (!hint) return null;

  return (
    <div id={id} className={clsx("u-hint", className)}>
      {hint}
    </div>
  );
};
