import React from "react";
import { CheckBox } from "@axiom-ui/react";
import type { CheckBoxPreviewProps } from "./types";

const CheckBoxPreview: React.FC<CheckBoxPreviewProps> = ({ common, variant, setIsChecked }) => {
  const variantAs = variant as any;

  return (
    <div className="flex flex-col gap-16 items-center w-full py-8">
      {/* Live Preview */}
      <div className="w-full flex flex-col gap-8 items-center">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Live Preview</h3>
          <p className="text-[10px] text-gray-400">Modular Anatomy — Responds to v3 State Logic</p>
        </div>
        <div className="w-full max-w-sm flex justify-center">
          <CheckBox {...common} variant={variantAs} label="Accept Terms & Conditions" hint="You must agree to proceed" onChange={(e) => setIsChecked(e.target.checked)} />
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
            <CheckBox label="Square Checkbox" style={{ "--checkbox-radius": "0px" } as React.CSSProperties} />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--checkbox-radius: 0px</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <CheckBox label="Custom Accent Color" checked readOnly style={{ "--checkbox-accent": "#ec4899" } as React.CSSProperties} />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--checkbox-accent: #ec4899</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <CheckBox label="Large Size Override" style={{ "--checkbox-size": "32px", "--checkbox-icon-size": "32px" } as React.CSSProperties} />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--checkbox-size: 32px</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <CheckBox label="Custom Border Color" style={{ "--checkbox-border-color": "var(--color-info)" } as React.CSSProperties} />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--checkbox-border-color</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckBoxPreview;
