import React from "react";
import { icons } from "@axiom-ui/icons-react";

const TokenSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-6">
    <h3 className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] px-2">{title}</h3>
    <div className="bg-white dark:bg-gray-800/50 p-8 rounded-3xl border border-gray-100 dark:border-gray-700/50 shadow-sm">{children}</div>
  </div>
);

const TokensPanel: React.FC = () => (
  <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
    {/* 1. Color Palette */}
    <TokenSection title="Color Palette (Brand & Status)">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { name: "Primary", token: "--color-primary", bg: "var(--color-primary)", on: "var(--color-on-primary)" },
          { name: "Secondary", token: "--color-secondary", bg: "var(--color-secondary)", on: "var(--color-on-secondary)" },
          { name: "Success", token: "--color-success", bg: "var(--color-success)", on: "var(--color-on-success)" },
          { name: "Error", token: "--color-error", bg: "var(--color-error)", on: "var(--color-on-error)" },
          { name: "Warning", token: "--color-warning", bg: "var(--color-warning)", on: "var(--color-on-warning)" },
          { name: "Info", token: "--color-info", bg: "var(--color-info)", on: "var(--color-on-info)" },
          { name: "Surface", token: "--color-surface", bg: "var(--color-surface)", on: "var(--color-on-surface)" },
          { name: "Background", token: "--color-background", bg: "var(--color-background)", on: "var(--color-on-background)" },
        ].map((c) => (
          <div key={c.name} className="space-y-2 group">
            <div className="h-24 w-full rounded-2xl shadow-inner border border-black/5 dark:border-white/5 transition-transform group-hover:scale-[1.02]" style={{ backgroundColor: c.bg }} />
            <div className="px-1">
              <p className="text-sm font-bold text-gray-900 dark:text-white">{c.name}</p>
              <p className="text-[10px] font-mono text-gray-400 uppercase">{c.token}</p>
            </div>
          </div>
        ))}
      </div>
    </TokenSection>

    {/* 2. Elevation System */}
    <TokenSection title="Elevation & Shadows">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { name: "Level 1 (Flat)", token: "--shadow-l1", shadow: "var(--shadow-l1)" },
          { name: "Level 2 (Raised)", token: "--shadow-l2", shadow: "var(--shadow-l2)" },
          { name: "Level 3 (Overlay)", token: "--shadow-l3", shadow: "var(--shadow-l3)" },
        ].map((s) => (
          <div
            key={s.name}
            className="aspect-video bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 flex flex-col items-center justify-center gap-2 p-4 transition-all"
            style={{ boxShadow: s.shadow }}
          >
            <p className="text-sm font-bold text-gray-900 dark:text-white">{s.name}</p>
            <p className="text-[10px] font-mono text-gray-400">{s.token}</p>
          </div>
        ))}
      </div>
    </TokenSection>

    {/* 3. Spacing Scale */}
    <TokenSection title="Spacing Scale">
      <div className="space-y-4">
        {[
          { label: "0.5 (2px)", token: "--space-0-5" },
          { label: "1 (4px)", token: "--space-1" },
          { label: "2 (8px)", token: "--space-2" },
          { label: "3 (12px)", token: "--space-3" },
          { label: "4 (16px)", token: "--space-4" },
          { label: "6 (24px)", token: "--space-6" },
          { label: "8 (32px)", token: "--space-8" },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-4 group">
            <div className="w-24 text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{s.label}</div>
            <div className="flex-1 h-6 bg-gray-100 dark:bg-gray-700 rounded-full relative overflow-hidden">
              <div className="absolute left-0 top-0 h-full bg-blue-500/20 dark:bg-blue-400/20 border-r border-blue-500/50" style={{ width: `var(${s.token})` }} />
            </div>
            <div className="text-[10px] font-mono text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">{s.token}</div>
          </div>
        ))}
      </div>
    </TokenSection>

    {/* 4. Typography Scale */}
    <TokenSection title="Typography (Scale & Weights)">
      <div className="divide-y divide-gray-100 dark:divide-gray-700">
        {[
          { label: "Display Large", token: "--font-size-display-l", size: "var(--font-size-display-l)" },
          { label: "Headline Medium", token: "--font-size-h2", size: "var(--font-size-h2)" },
          { label: "Body Large", token: "--font-size-body-l", size: "var(--font-size-body-l)" },
          { label: "Body Standard", token: "--font-size-body-m", size: "var(--font-size-body-m)" },
          { label: "Caption", token: "--font-size-caption", size: "var(--font-size-caption)" },
        ].map((t) => (
          <div key={t.label} className="py-6 first:pt-0 last:pb-0 flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold text-blue-500 uppercase mb-1">{t.label}</p>
              <p className="text-gray-900 dark:text-white" style={{ fontSize: t.size }}>
                The quick brown fox jumps over the lazy dog.
              </p>
            </div>
            <p className="text-[10px] font-mono text-gray-400">{t.token}</p>
          </div>
        ))}
      </div>
    </TokenSection>

    {/* 5. Icon Library */}
    <TokenSection title="Icon Library">
      <div className="space-y-10">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {Object.keys(icons).map((iconName) => {
            const CurrentIcon = icons[iconName as keyof typeof icons];
            return (
              <div
                key={iconName}
                className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm transition-all hover:border-blue-200 dark:hover:border-blue-900"
              >
                <div className="flex gap-4 items-center justify-center w-full">
                  <div className="flex flex-col items-center gap-2 flex-1">
                    <div className="w-10 h-10 flex items-center justify-center bg-gray-50 dark:bg-gray-900/50 rounded-xl text-gray-700 dark:text-gray-300">
                      <CurrentIcon size={24} variant="outline" />
                    </div>
                    <span className="text-[8px] font-mono text-gray-400 uppercase tracking-widest">Outline</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 flex-1">
                    <div className="w-10 h-10 flex items-center justify-center bg-gray-50 dark:bg-gray-900/50 rounded-xl text-gray-700 dark:text-gray-300">
                      <CurrentIcon size={24} variant="default" />
                    </div>
                    <span className="text-[8px] font-mono text-gray-400 uppercase tracking-widest">Solid</span>
                  </div>
                </div>
                <p className="text-[10px] font-black text-gray-900 dark:text-white uppercase tracking-tighter truncate w-full text-center">{iconName}</p>
              </div>
            );
          })}
        </div>

        {/* Section Footer: Icon Details */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-gray-700">
          <div className="flex gap-8">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Default Size</span>
              <span className="text-sm font-mono text-gray-900 dark:text-white">24px (md)</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Default Stroke</span>
              <span className="text-sm font-mono text-gray-900 dark:text-white">2px</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Grid Baseline</span>
              <span className="text-sm font-mono text-gray-900 dark:text-white">24x24</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-gray-400">
              Total Icons: <strong className="text-gray-900 dark:text-white">{Object.keys(icons).length}</strong>
            </span>
          </div>
        </div>
      </div>
    </TokenSection>
  </div>
);

export default TokensPanel;
