import React from "react";
import { Button } from "@axiom-ui/react";
import type { PreviewComponentProps } from "./types";

const ButtonPreview: React.FC<PreviewComponentProps> = ({ common, variant }) => {
  const variantAs = variant as any;

  return (
    <div className="flex flex-col gap-16 items-center w-full py-8">
      {/* Icon Composition (not covered by config panel) */}
      <div className="w-full flex flex-col gap-8 items-center">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Icon Composition</h3>
          <p className="text-[10px] text-gray-400">Flex layout &amp; spacing tokens — responds to sidebar controls</p>
        </div>
        <div className="flex flex-wrap gap-8 justify-center items-end">
          <div className="flex flex-col items-center gap-3">
            <Button {...common} variant={variantAs} loading={common.loading}>
              Standard Action
            </Button>
            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">No Icon</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Button
              {...common}
              variant={variantAs}
              loading={common.loading}
              leadingIcon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              }
            >
              Leading Icon
            </Button>
            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">leadingIcon</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Button
              {...common}
              variant={variantAs}
              loading={common.loading}
              trailingIcon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              }
            >
              Trailing Icon
            </Button>
            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">trailingIcon</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Button
              {...common}
              variant={variantAs}
              loading={common.loading}
              leadingIcon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                  <polyline points="17 21 17 13 7 13 7 21" />
                  <polyline points="7 3 7 8 15 8" />
                </svg>
              }
              trailingIcon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              }
            >
              Both Icons
            </Button>
            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">Both Slots</span>
          </div>
        </div>
      </div>

      {/* Shadow Variable Overrides */}
      <div className="w-full flex flex-col gap-10 items-center pt-16 border-t border-gray-100 dark:border-gray-800">
        <div className="text-center">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Shadow Variable Overrides</h3>
          <p className="text-[10px] text-gray-400 mt-1 italic">Runtime CSS custom property injection — proves full customizability</p>
        </div>
        <div className="flex flex-wrap gap-10 justify-center">
          <div className="flex flex-col items-center gap-4">
            <Button style={{ "--btn-bg": "#f43f5e", "--btn-color": "white" } as React.CSSProperties}>Rose Override</Button>
            <span className="text-[9px] font-mono text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--btn-bg: #f43f5e</span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Button style={{ "--btn-radius": "0px", "--btn-accent": "#1e293b" } as React.CSSProperties}>Industrial</Button>
            <span className="text-[9px] font-mono text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--btn-radius: 0px</span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Button variant="outline" style={{ "--btn-border-width": "3px", "--btn-accent": "#10b981" } as React.CSSProperties}>
              Emerald Border
            </Button>
            <span className="text-[9px] font-mono text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--btn-border-width: 3px</span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Button style={{ "--btn-px": "2rem", "--btn-py": "1rem", "--btn-font-size": "1rem" } as React.CSSProperties}>Custom Spacing</Button>
            <span className="text-[9px] font-mono text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--btn-px / --btn-py</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ButtonPreview;
