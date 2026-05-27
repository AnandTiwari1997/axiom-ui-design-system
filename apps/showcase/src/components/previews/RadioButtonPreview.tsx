import React from "react";
import { RadioButton } from "@axiom-ui/react";
import type { PreviewComponentProps } from "./types";

const RadioButtonPreview: React.FC<PreviewComponentProps> = ({ common, variant }) => {
  const variantAs = variant as any;

  return (
    <div className="flex flex-col gap-12 items-center w-full py-8">
      <div className="w-full flex flex-col gap-8 items-center">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Live Preview</h3>
          <p className="text-[10px] text-gray-400">Standard Radio Button Group — Responds to Sidebar Controls</p>
        </div>
        <div className="w-full max-w-sm space-y-4">
          <RadioButton
            {...common}
            variant={variantAs}
            label="Option A: Default Selection"
            hint={common.error ? undefined : "Choose this option as your primary selection"}
            name="radio-showcase-group"
            value="a"
            checked={common.checked || undefined}
          />
          <RadioButton
            {...common}
            variant={variantAs}
            label="Option B: Alternative Choice"
            hint={common.error ? undefined : "Choose this option for alternative configuration"}
            name="radio-showcase-group"
            value="b"
            checked={common.checked ? false : undefined}
          />
        </div>
      </div>

      {/* Shadow Variable Overrides */}
      <div className="w-full flex flex-col gap-10 items-center pt-16 border-t border-gray-100 dark:border-gray-800">
        <div className="text-center">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Shadow Variable Overrides</h3>
          <p className="text-[10px] text-gray-400 mt-1 italic">Testing Tier 2 Logic Gates (Public API)</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-2xl justify-items-center">
          <div className="flex flex-col items-center gap-3">
            <RadioButton label="Square Radio Button" style={{ "--radio-radius": "4px" } as React.CSSProperties} checked />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--radio-radius: 4px</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <RadioButton label="Custom Accent Color" checked style={{ "--radio-accent": "#ec4899" } as React.CSSProperties} />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--radio-accent: #ec4899</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <RadioButton label="Large Size Override" checked style={{ "--radio-size": "32px", "--radio-inner-size": "16px" } as React.CSSProperties} />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--radio-size: 32px</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <RadioButton label="Custom Border Color" style={{ "--radio-border-color": "var(--color-info)" } as React.CSSProperties} />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--radio-border-color</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RadioButtonPreview;
