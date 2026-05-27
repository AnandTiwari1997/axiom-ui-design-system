import React from "react";
import { Chip } from "@axiom-ui/react";
import { ConfirmIcon, CloseIcon } from "@axiom-ui/icons-react";
import type { PreviewComponentProps } from "./types";

const ChipPreview: React.FC<PreviewComponentProps> = ({ common, variant }) => {
  const variantAs = variant as any;

  return (
    <div className="w-full max-w-md space-y-12">
      <div className="space-y-6 flex flex-col items-center">
        <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Live Preview</h3>
        <div className="flex flex-wrap gap-4 justify-center">
          <Chip {...common} error={common.error ? true : false} variant={variantAs} label="Standard Chip" />
          <Chip
            {...common}
            error={common.error ? true : false}
            variant={variantAs}
            label="With Leading Icon"
            leadingIcon={<ConfirmIcon size="sm" />}
          />
          <Chip
            {...common}
            error={common.error ? true : false}
            variant={variantAs}
            label="Dismissible"
            trailingIcon={<CloseIcon size="sm" />}
          />
        </div>
      </div>

      <div className="space-y-8 pt-12 border-t border-gray-100 dark:border-gray-800">
        <div className="text-center">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Architecture Validation</h3>
          <p className="text-[10px] text-gray-400 mt-1">Testing reactivity and logic gates</p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col items-center gap-4">
            <Chip label="Deep Shadow Override" style={{ "--chip-shadow": "0 20px 25px -5px rgb(0 0 0 / 0.1)" } as React.CSSProperties} />
            <span className="text-[8px] font-mono text-gray-400 uppercase">Shadow Gate</span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Chip label="Square Radius" style={{ "--chip-radius": "4px" } as React.CSSProperties} />
            <span className="text-[8px] font-mono text-gray-400 uppercase">Radius Gate</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChipPreview;
