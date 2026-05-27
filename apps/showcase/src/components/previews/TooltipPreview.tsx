import React from "react";
import { Tooltip, Button } from "@axiom-ui/react";
import type { TooltipPreviewProps } from "./types";

const TooltipPreview: React.FC<TooltipPreviewProps> = ({ common, variant, position, isChecked }) => {
  const variantAs = variant as any;

  return (
    <div className="flex flex-col gap-16 items-center w-full py-8">
      {/* Live Preview */}
      <div className="w-full flex flex-col gap-8 items-center">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Live Preview</h3>
          <p className="text-[10px] text-gray-400">Modular Anatomy — Responds to Configuration</p>
        </div>
        <div className="flex justify-center py-10">
          <Tooltip
            content="This is an interactive tooltip!"
            position={position as any}
            accent={common.accent as any}
            size={common.size as any}
            variant={variantAs}
            opened={isChecked}
          >
            <Button {...common}>Hover or Focus Trigger</Button>
          </Tooltip>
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
            <Tooltip content="Custom Pink Glowing Tooltip" variant={variantAs} style={{ "--tooltip-bg": "#ec4899", "--tooltip-shadow": "0 0 15px rgba(236, 72, 153, 0.5)" } as React.CSSProperties}>
              <Button variant="outline" size="sm" style={{ cursor: "default" }}>Pink Glowing</Button>
            </Tooltip>
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded mt-2">--tooltip-bg: #ec4899</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Tooltip content="Large Custom Padding" variant={variantAs} style={{ "--tooltip-padding-x": "24px", "--tooltip-padding-y": "16px", "--tooltip-radius": "16px" } as React.CSSProperties}>
              <Button variant="outline" size="sm" style={{ cursor: "default" }}>Pill Curved</Button>
            </Tooltip>
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded mt-2">--tooltip-radius: 16px</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TooltipPreview;
