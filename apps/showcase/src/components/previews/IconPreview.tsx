import React from "react";
import { Icon, HomeIcon, SearchIcon, TrashIcon, SettingsIcon } from "@axiom-ui/icons-react";
import type { IconPreviewProps } from "./types";

const IconPreview: React.FC<IconPreviewProps> = ({ variant, accent, size }) => {
  const variantAs = variant as any;

  return (
    <div className="flex flex-col gap-16 items-center w-full py-8">
      <div className="w-full flex flex-col gap-8 items-center">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Live Preview</h3>
          <p className="text-[10px] text-gray-400">
            Monochrome mask. Uses standard <code>.ax-icon-*</code> classes.
          </p>
        </div>
        <div className="flex flex-wrap gap-12 justify-center items-center">
          {["home", "search", "trash", "settings", "plus"].map((iconName) => (
            <div key={iconName} className="flex flex-col items-center gap-3">
              <i className={`ax-icon ax-icon--accent-${accent} ${variant == "default" ? `ax-icon-${iconName}` : `ax-icon-${iconName}-${variant}`} ax-icon--size-${size}`}></i>
              <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">{iconName}</span>
            </div>
          ))}
          <div className="flex flex-col items-center gap-3">
            <Icon variant={variantAs} accent={accent as any} size={size}>
              <use href="@fs/Users/anandtiwari/Documents/GitHub/information-utility-design-system/packages/icons/src/sprite.svg#ax-icon-home" />
            </Icon>
            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">External Ref</span>
          </div>
        </div>
      </div>

      {/* 1. Simple HTML Mode (Mask Utility) */}
      <div className="w-full flex flex-col gap-8 items-center pt-16 border-t border-gray-100 dark:border-gray-800">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">1. Simple HTML Mode (Mask Utility)</h3>
          <p className="text-[10px] text-gray-400">
            Monochrome mask. Uses standard <code>.ax-icon-*</code> classes.
          </p>
        </div>
        <div className="flex flex-wrap gap-12 justify-center items-center">
          {["home", "search", "trash", "settings", "plus"].map((iconName) => (
            <div key={iconName} className="flex flex-col items-center gap-3">
              <i className={`ax-icon ax-icon-${iconName} ax-icon--size-lg`}></i>
              <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">{iconName}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Advanced HTML Mode (Sprite) */}
      <div className="w-full flex flex-col gap-8 items-center pt-16 border-t border-gray-100 dark:border-gray-800">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-[10px] font-bold text-purple-500 uppercase tracking-[0.2em]">2. Advanced HTML Mode (Sprite)</h3>
          <p className="text-[10px] text-gray-400">
            High-performance SVG Sprite from external <code>sprite.svg</code>.
          </p>
        </div>
        <div className="flex flex-wrap gap-12 justify-center items-center">
          <div className="flex flex-col items-center gap-3">
            <span className="ax-icon" style={{ fontSize: "24px" }}>
              <svg>
                <use href="@fs/Users/anandtiwari/Documents/GitHub/information-utility-design-system/packages/icons/src/sprite.svg#ax-icon-home" />
              </svg>
            </span>
            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">External Ref</span>
          </div>
        </div>
      </div>

      {/* 3. React Mode (Dedicated Components) */}
      <div className="w-full flex flex-col gap-8 items-center pt-16 border-t border-gray-100 dark:border-gray-800">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-[10px] font-bold text-green-500 uppercase tracking-[0.2em]">3. React Mode (Dedicated Components)</h3>
          <p className="text-[10px] text-gray-400">Self-contained components. No sprite or mask required.</p>
        </div>
        <div className="flex flex-wrap gap-12 justify-center items-center">
          <HomeIcon size={size} accent={accent as any} variant={variant as any} />
          <SearchIcon size={size} strokeWidth={1.5} variant={variant as any} accent={accent as any} style={{ "--icon-stroke-color": "green" } as React.CSSProperties} />
          <TrashIcon size={size} strokeWidth={3} variant={variant as any} accent={accent as any} color="var(--color-error)" />
          <SettingsIcon size={size} variant={variant as any} accent={accent as any} className="animate-spin" style={{ animationDuration: "4s" }} />
        </div>
      </div>
    </div>
  );
};

export default IconPreview;
