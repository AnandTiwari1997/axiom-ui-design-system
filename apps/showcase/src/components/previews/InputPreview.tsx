import React from "react";
import { Input } from "@axiom-ui/react";
import type { PreviewComponentProps } from "./types";

const InputPreview: React.FC<PreviewComponentProps> = ({ common, variant }) => {
  const variantAs = variant as any;

  return (
    <div className="w-full max-w-sm space-y-12">
      <div className="space-y-4">
        <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] text-center">Live Preview</h3>
        <Input {...common} variant={variantAs} label="Email Address" placeholder="alex@example.com" />
        <Input
          {...common}
          variant={variantAs}
          label="Leading Icon"
          placeholder="Search settings..."
          leadingIcon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          }
        />
        <Input
          {...common}
          variant={variantAs}
          label="Trailing Icon"
          placeholder="Password"
          type="password"
          trailingIcon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          }
        />
      </div>
      <div className="space-y-6 pt-12 border-t border-gray-100 dark:border-gray-800">
        <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] text-center">Shadow Overrides</h3>
        <Input label="Custom Background" placeholder="Override --input-bg" style={{ "--input-bg": "var(--color-surface-container-highest)" } as React.CSSProperties} />
        <Input label="Square Input" placeholder="Override --input-radius" style={{ "--input-radius": "0px" } as React.CSSProperties} />
      </div>
    </div>
  );
};

export default InputPreview;
