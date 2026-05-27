import React from "react";
import { Avatar } from "@axiom-ui/react";
import type { AvatarPreviewProps } from "./types";

const AvatarPreview: React.FC<AvatarPreviewProps> = ({ common, variant, isInteractive }) => {
  return (
    <div className="flex flex-col gap-16 items-center w-full py-8">
      {/* Live Preview */}
      <div className="w-full flex flex-col gap-8 items-center">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Live Preview</h3>
          <p className="text-[10px] text-gray-400">Modular Anatomy — Responds to Configuration</p>
        </div>
        <div className="flex justify-center gap-8 py-4">
          <Avatar
            name="John Doe"
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
            size={common.size as "sm" | "md" | "lg"}
            variant={variant as "default" | "outline" | "ghost"}
            accent={common.accent as any}
            status={common.disabled ? undefined : "online"}
            disabled={common.disabled}
            isInteractive={isInteractive}
          />
          <Avatar
            name="Jane Doe"
            size={common.size as "sm" | "md" | "lg"}
            variant={variant as "default" | "outline" | "ghost"}
            accent={common.accent as any}
            status={common.disabled ? undefined : "away"}
            disabled={common.disabled}
            isInteractive={isInteractive}
          />
        </div>
      </div>

      {/* Shadow Variable Overrides */}
      <div className="w-full flex flex-col gap-10 items-center pt-16 border-t border-gray-100 dark:border-gray-800">
        <div className="text-center">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Shadow Variable Overrides</h3>
          <p className="text-[10px] text-gray-400 mt-1 italic">Testing Tier 2 Custom Override APIs</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-4xl justify-items-center">
          <div className="flex flex-col items-center gap-3">
            <Avatar
              name="Gigantic Size"
              style={{ "--avatar-size": "80px", "--avatar-font-size": "28px" } as React.CSSProperties}
            />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--avatar-size: 80px</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Avatar
              name="Custom Rounded"
              style={{ "--avatar-radius": "16px", "--avatar-accent": "var(--color-warning-container)", "--avatar-accent-color": "var(--color-warning)" } as React.CSSProperties}
            />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--avatar-radius: 16px</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Avatar
              name="Custom Badge"
              status="online"
              style={{ "--avatar-badge-size": "16px", "--avatar-badge-bg": "#a855f7" } as React.CSSProperties}
            />
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--avatar-badge-bg: #a855f7</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvatarPreview;
