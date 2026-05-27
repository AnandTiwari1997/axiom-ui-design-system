import React from "react";
import { Slider } from "@axiom-ui/react";
import type { SliderPreviewProps } from "./types";

const SliderPreview: React.FC<SliderPreviewProps> = ({ common, variant, sliderValue, setSliderValue }) => {
  return (
    <div className="flex flex-col gap-16 items-center w-full py-8">
      {/* Live Preview */}
      <div className="w-full flex flex-col gap-8 items-center">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Live Preview</h3>
          <p className="text-[10px] text-gray-400">Modular Anatomy — Responds to v3 State Logic</p>
        </div>
        <div className="w-full max-w-sm">
          <Slider
            {...common}
            variant={variant as "default" | "outline"}
            accent={common.accent as any}
            size={common.size as "sm" | "md" | "lg"}
            disabled={common.disabled}
            error={common.error ? "Value exceeds safe operating limits" : undefined}
            label="System Volume Control"
            hint="Adjust the slider to configure standard decibel output levels"
            value={sliderValue}
            valueSuffix="%"
            onChange={(val) => setSliderValue(val)}
          />
        </div>
      </div>

      {/* Shadow Variable Overrides */}
      <div className="w-full flex flex-col gap-10 items-center pt-16 border-t border-gray-100 dark:border-gray-800">
        <div className="text-center">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Shadow Variable Overrides</h3>
          <p className="text-[10px] text-gray-400 mt-1 italic">Testing Tier 2 Custom Override APIs</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-4xl justify-items-center">
          <div className="flex flex-col items-center gap-3 w-full max-w-sm">
            <Slider
              label="Custom Thick Indigo Track"
              defaultValue={40}
              style={
                {
                  "--ax-slider-track-height": "8px",
                  "--ax-slider-color-fill": "var(--color-indigo-500, #6366f1)",
                  "--ax-slider-color-thumb-border": "var(--color-indigo-500, #6366f1)",
                } as React.CSSProperties
              }
            />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">track-height: 8px / fill: indigo</span>
          </div>
          <div className="flex flex-col items-center gap-3 w-full max-w-sm">
            <Slider
              label="Hot Pink & Oversized Thumb"
              defaultValue={75}
              style={
                {
                  "--ax-slider-thumb-size": "32px",
                  "--ax-slider-color-fill": "#ec4899",
                  "--ax-slider-color-thumb-border": "#ec4899",
                } as React.CSSProperties
              }
            />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">thumb-size: 32px / fill: #ec4899</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SliderPreview;
