import React from "react";
import { ProgressBar, Slider } from "@axiom-ui/react";
import type { ProgressBarPreviewProps } from "./types";

const ProgressBarPreview: React.FC<ProgressBarPreviewProps> = ({ common, variant, sliderValue, setSliderValue }) => {
  return (
    <div className="flex flex-col gap-16 items-center w-full py-8">
      {/* Live Preview */}
      <div className="w-full flex flex-col gap-8 items-center">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Live Preview</h3>
          <p className="text-[10px] text-gray-400">1px Geometric Fidelity — Responds to Configuration and Slider Control</p>
        </div>
        <div className="w-full max-w-sm space-y-6">
          <ProgressBar
            {...common}
            variant={variant as any}
            value={sliderValue}
            label="Database Synchronization"
            hint="Synchronizing local cache indices to central data store..."
            valueSuffix="%"
            autoSuccess
          />

          {/* Embedded control to adjust the value directly inside this screen */}
          <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-lg space-y-2 border border-gray-100 dark:border-gray-800">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Interactive Progress Controller</span>
              <span className="text-xs font-mono text-gray-900 dark:text-white font-bold">{sliderValue}%</span>
            </div>
            <Slider value={sliderValue} onChange={(val) => setSliderValue(val)} size="sm" label="" />
          </div>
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
            <ProgressBar
              label="Ultra-Tall Track & Pill Radius"
              value={sliderValue}
              valueSuffix="%"
              style={
                {
                  "--ax-progress-bar-height": "18px",
                  "--ax-progress-bar-radius": "100px",
                } as React.CSSProperties
              }
            />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">height: 18px / radius: 100px</span>
          </div>

          <div className="flex flex-col items-center gap-3 w-full max-w-sm">
            <ProgressBar
              label="Fuchsia Liquid Accent Override"
              value={sliderValue}
              valueSuffix="%"
              style={
                {
                  "--ax-progress-bar-fill-bg": "linear-gradient(90deg, #d946ef 0%, #a21caf 100%)",
                  "--ax-progress-bar-accent-color": "#d946ef",
                } as React.CSSProperties
              }
            />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">fill-bg: linear fuchsia gradient</span>
          </div>

          <div className="flex flex-col items-center gap-3 w-full max-w-sm">
            <ProgressBar
              label="Double-Border Outline Track with Glass Track BG"
              value={sliderValue}
              variant="outline"
              valueSuffix="%"
              style={
                {
                  "--ax-progress-bar-track-border": "2px double var(--color-indigo-500, #6366f1)",
                  "--ax-progress-bar-track-bg": "rgba(99, 102, 241, 0.05)",
                  "--ax-progress-bar-fill-bg": "var(--color-indigo-500, #6366f1)",
                } as React.CSSProperties
              }
            />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">double track-border / track-bg: glass indigo</span>
          </div>

          <div className="flex flex-col items-center gap-3 w-full max-w-sm">
            <ProgressBar
              label="Retro Cyberpunk Styling (Teal Track & Neon Yellow Fill)"
              value={sliderValue}
              valueSuffix="%"
              style={
                {
                  "--ax-progress-bar-track-bg": "#0f172a",
                  "--ax-progress-bar-track-border": "1px solid #06b6d4",
                  "--ax-progress-bar-fill-bg": "#eab308",
                  "--ax-progress-bar-color-label": "#06b6d4",
                  "--ax-progress-bar-color-value": "#eab308",
                } as React.CSSProperties
              }
            />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">custom labels & retro colors</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBarPreview;
