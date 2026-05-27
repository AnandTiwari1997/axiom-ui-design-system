import React from "react";

export interface ErrorProps {
  error?: React.ReactNode;
  hasError?: boolean;
  className?: string;
  id?: string;
  showIcon?: boolean;
}

export const Error: React.FC<ErrorProps> = ({ error, hasError, className, id, showIcon = true }) => {
  if (!hasError || !error) return null;

  return (
    <div className="u-error-wrapper is-visible">
      <div id={id} className={`u-error-content ${className || ""}`.trim()}>
        {showIcon && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        )}
        {error}
      </div>
    </div>
  );
};
