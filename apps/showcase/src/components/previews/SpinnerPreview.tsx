import React from "react";
import { Spinner } from "@axiom-ui/react";
import type { PreviewComponentProps } from "./types";

const SpinnerPreview: React.FC<PreviewComponentProps> = ({ common }) => {
  return (
    <div className="flex flex-col gap-16 items-center w-full py-8">
      {/* Live Preview */}
      <div className="w-full flex flex-col gap-8 items-center">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Live Preview</h3>
          <p className="text-[10px] text-gray-400">1px Geometric Fidelity — Responds to Configuration</p>
        </div>
        <div className="flex flex-wrap gap-12 justify-center items-center">
          <div className="flex flex-col items-center gap-3">
            <Spinner {...common} label="Status Label" />
            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">With Label</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Spinner {...common} size="sm" accent="secondary" />
            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">Small Secondary</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Spinner {...common} size="lg" accent="danger" hint="System alert" />
            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">Large Danger</span>
          </div>
        </div>
      </div>

      {/* Shadow Variable Overrides */}
      <div className="w-full flex flex-col gap-10 items-center pt-16 border-t border-gray-100 dark:border-gray-800">
        <div className="text-center">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Shadow Variable Overrides</h3>
          <p className="text-[10px] text-gray-400 mt-1 italic">Testing the Tiered Shadow Logic Gate</p>
        </div>
        <div className="flex flex-wrap gap-12 justify-center items-end">
          <div className="flex flex-col items-center gap-4">
            <Spinner style={{ "--spinner-color": "#f59e0b" } as React.CSSProperties} />
            <span className="text-[9px] font-mono text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--spinner-color: Amber</span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Spinner style={{ "--spinner-stroke": "3px" } as React.CSSProperties} size="lg" />
            <span className="text-[9px] font-mono text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--spinner-stroke: 3px</span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Spinner style={{ "--spinner-speed": "300ms" } as React.CSSProperties} />
            <span className="text-[9px] font-mono text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--spinner-speed: 300ms</span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Spinner style={{ "--spinner-track-color": "rgba(255, 0, 0, 0.1)" } as React.CSSProperties} />
            <span className="text-[9px] font-mono text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--spinner-track-color</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpinnerPreview;
