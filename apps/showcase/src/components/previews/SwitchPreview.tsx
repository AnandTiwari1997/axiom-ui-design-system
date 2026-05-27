import React from "react";
import { Switch } from "@axiom-ui/react";
import type { SwitchPreviewProps } from "./types";

const SwitchPreview: React.FC<SwitchPreviewProps> = ({ common, variant, isChecked, setIsChecked }) => {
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
          <Switch
            {...common}
            variant={variantAs}
            label="Enable System Notifications"
            hint="Get real-time updates and push alerts"
            checked={isChecked}
            onChange={(e) => setIsChecked(e.target.checked)}
          />
        </div>
      </div>

      {/* Shadow Variable Overrides */}
      <div className="w-full flex flex-col gap-10 items-center pt-16 border-t border-gray-100 dark:border-gray-800">
        <div className="text-center">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Shadow Variable Overrides</h3>
          <p className="text-[10px] text-gray-400 mt-1 italic">Testing Tier 2 Custom Override APIs</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-2xl justify-items-center">
          <div className="flex flex-col items-center gap-3">
            <Switch label="Square Toggle Track" style={{ "--switch-radius": "4px" } as React.CSSProperties} checked />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--switch-radius: 4px</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Switch label="Hot Pink Accent" style={{ "--switch-accent": "#ec4899" } as React.CSSProperties} checked />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--switch-accent: #ec4899</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Switch label="Custom Track Background" style={{ "--switch-bg": "var(--color-secondary-container)" } as React.CSSProperties} />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--switch-bg: secondary-container</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Switch
              label="Gigantic Toggle Thumb"
              checked
              style={{ "--switch-width": "64px", "--switch-height": "28px", "--switch-thumb-size": "24px", "--switch-padding": "2px" } as React.CSSProperties}
            />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">custom width / height / thumb</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwitchPreview;
