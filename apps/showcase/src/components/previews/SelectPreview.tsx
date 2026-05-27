import React from "react";
import { Select } from "@axiom-ui/react";
import type { PreviewComponentProps } from "./types";

const SelectPreview: React.FC<PreviewComponentProps> = ({ common, variant }) => {
  const variantAs = variant as any;

  return (
    <div className="flex flex-col gap-16 items-center w-full py-8">
      {/* Live Preview */}
      <div className="w-full flex flex-col gap-8 items-center">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Live Preview</h3>
          <p className="text-[10px] text-gray-400">Modular Anatomy — Responds to v3 State Logic</p>
        </div>
        <div className="w-full max-w-sm">
          <Select
            {...common}
            variant={variantAs}
            label="Select Category"
            hint="Choose the most relevant industry"
            options={[
              { label: "Technology & Software", value: "tech" },
              { label: "Healthcare & Biotech", value: "health" },
              { label: "Education & Research", value: "edu" },
              { label: "Finance & Banking", value: "finance" },
            ]}
            placeholder="Choose an option..."
          />
        </div>
      </div>

      {/* Shadow Variable Overrides */}
      <div className="w-full flex flex-col gap-10 items-center pt-16 border-t border-gray-100 dark:border-gray-800">
        <div className="text-center">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Shadow Variable Overrides</h3>
          <p className="text-[10px] text-gray-400 mt-1 italic">Testing Tier 2 Logic Gates (Public API)</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl">
          <div className="flex flex-col gap-3">
            <Select
              label="Custom Radius & Border"
              style={{ "--select-radius": "0px", "--select-border": "var(--color-on-surface)" } as React.CSSProperties}
              options={[{ label: "Industrial Option", value: "1" }]}
            />
            <span className="text-[9px] font-mono text-gray-400">--select-border: on-surface</span>
          </div>
          <div className="flex flex-col gap-3">
            <Select
              label="Brand Background"
              style={{ "--select-bg": "var(--color-secondary-container)", "--select-color": "var(--color-on-secondary-container)" } as React.CSSProperties}
              options={[{ label: "Branded Option", value: "1" }]}
            />
            <span className="text-[9px] font-mono text-gray-400">--select-bg: secondary-container</span>
          </div>
          <div className="flex flex-col gap-3">
            <Select
              label="Custom Accent Color"
              style={{ "--select-accent": "#ec4899" } as React.CSSProperties}
              options={[{ label: "Pink Accent", value: "1" }]}
              error="Focus to see custom accent"
            />
            <span className="text-[9px] font-mono text-gray-400">--select-accent: #ec4899</span>
          </div>
          <div className="flex flex-col gap-3">
            <Select label="Minimal Ghost" variant="ghost" style={{ "--select-shadow": "none" } as React.CSSProperties} options={[{ label: "No Shadow", value: "1" }]} />
            <span className="text-[9px] font-mono text-gray-400">--select-shadow: none</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectPreview;
