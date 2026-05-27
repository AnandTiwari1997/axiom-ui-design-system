import React from "react";
import { IconButton } from "@axiom-ui/react";
import type { PreviewComponentProps } from "./types";

const IconButtonPreview: React.FC<PreviewComponentProps> = ({ common, variant }) => {
  const variantAs = variant as any;

  return (
    <div className="flex flex-col gap-12 items-center w-full">
      <div className="flex flex-col gap-6 items-center">
        <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Live Preview</h3>
        <div className="flex gap-4 items-center">
          <IconButton {...common} variant={variantAs} loading={common.loading} aria-label="Action">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </IconButton>
          <IconButton {...common} variant="outline" aria-label="Action">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 19l7-7-7-7M5 12h14" />
            </svg>
          </IconButton>
        </div>
      </div>

      <div className="flex flex-col gap-8 items-center pt-12 border-t border-gray-100 dark:border-gray-800 w-full">
        <div className="text-center">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">IconButton Overrides</h3>
        </div>
        <div className="flex gap-8">
          <div className="flex flex-col items-center gap-3">
            <IconButton style={{ "--icon-btn-bg": "#7c3aed", "--icon-btn-color": "white" } as React.CSSProperties} aria-label="Violet">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </IconButton>
            <span className="text-[9px] font-mono text-gray-400">--icon-btn-bg</span>
          </div>

          <div className="flex flex-col items-center gap-3">
            <IconButton variant="ghost" style={{ "--icon-btn-accent": "#f97316" } as React.CSSProperties} aria-label="Orange">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </IconButton>
            <span className="text-[9px] font-mono text-gray-400">--icon-btn-accent</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IconButtonPreview;
