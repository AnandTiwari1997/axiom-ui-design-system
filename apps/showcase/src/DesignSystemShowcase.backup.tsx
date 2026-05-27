import React, { useState } from "react";
import { Button, IconButton, Input, Select, CheckBox, RadioButton, Switch, Avatar, Slider, ProgressBar, Spinner, Tooltip, Chip } from "@axiom-ui/react";
import { Icon, icons, HomeIcon, SearchIcon, TrashIcon, SettingsIcon, PlusIcon, EditIcon, LaptopIcon, BagIcon, FilterIcon, NamedIcon, ConfirmIcon, CloseIcon } from "@axiom-ui/icons-react";
import spriteUrl from "../../../packages/icons/src/sprite.svg";

import { ThemeToggle } from "./ThemeToggle";

const COMPONENTS = ["Button", "IconButton", "Icon", "Input", "Select", "CheckBox", "RadioButton", "Switch", "Avatar", "Slider", "ProgressBar", "Spinner", "Tooltip", "Chip"] as const;

type ComponentName = (typeof COMPONENTS)[number];
type TabType = "Components" | "Tokens";

const COMPONENT_PROPS: Record<string, string[]> = {
  Button: ["variant", "size", "accent", "fx", "loading", "disabled"],
  IconButton: ["variant", "size", "accent", "fx", "loading", "disabled"],
  Icon: ["name", "size", "variant", "accent", "disabled"],
  Input: ["variant", "size", "accent", "label", "hint", "error", "disabled", "readOnly"],
  Select: ["variant", "size", "accent", "label", "hint", "error", "disabled"],
  CheckBox: ["variant", "size", "accent", "label", "disabled", "checked", "indeterminate", "error"],
  RadioButton: ["variant", "size", "accent", "label", "hint", "error", "disabled", "checked"],
  Switch: ["variant", "size", "accent", "label", "disabled", "checked", "error"],
  Avatar: ["size", "variant", "accent", "status", "disabled", "interactive"],
  Slider: ["variant", "size", "accent", "disabled", "error"],
  ProgressBar: ["variant", "size", "accent", "disabled", "error", "indeterminate"],
  Spinner: ["size", "accent", "error", "disabled"],
  Tooltip: ["position", "accent", "size", "variant"],
  Chip: ["variant", "size", "accent", "selected", "disabled", "error"],
};

const DesignSystemShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>("Components");
  const [activeComponent, setActiveComponent] = useState<ComponentName>("Button");
  const [searchQuery, setSearchQuery] = useState("");

  const isControlDisabled = (control: string) => {
    return !COMPONENT_PROPS[activeComponent].includes(control);
  };

  // Controls
  const [accent, setAccent] = useState("primary");
  const [size, setSize] = useState("md");
  const [variant, setVariant] = useState("default");
  const [isLoading, setIsLoading] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [isIndeterminate, setIsIndeterminate] = useState(false);
  const [isSelected, setIsSelected] = useState(false);
  const [position, setPosition] = useState("top");
  const [isInteractive, setIsInteractive] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);

  React.useEffect(() => {
    if (activeComponent === "Avatar" && accent !== "primary" && accent !== "secondary") {
      setAccent("primary");
    }
  }, [activeComponent, accent]);

  // Icon Playground States
  const [iconSearch, setIconSearch] = useState("");
  const [iconPlaygroundSize, setIconPlaygroundSize] = useState(32);
  const [iconPlaygroundVariant, setIconPlaygroundVariant] = useState<"solid" | "outline">("outline");
  const [iconPlaygroundAccent, setIconPlaygroundAccent] = useState("primary");
  const [iconPlaygroundDisabled, setIconPlaygroundDisabled] = useState(false);

  // Token Visualization Helper
  const TokenSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="space-y-6">
      <h3 className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] px-2">{title}</h3>
      <div className="bg-white dark:bg-gray-800/50 p-8 rounded-3xl border border-gray-100 dark:border-gray-700/50 shadow-sm">{children}</div>
    </div>
  );

  const renderTokens = () => (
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

  const renderActiveComponent = () => {
    const common = {
      accent: accent as any,
      size: size as any,
      disabled: isDisabled,
      readOnly: isReadOnly,
      checked: isChecked,
      indeterminate: isIndeterminate,
      loading: isLoading,
      error: isError ? "This is a validation error message" : undefined,
      selected: isSelected,
    };

    const variantAs = variant as any;

    switch (activeComponent) {
      case "Button":
        return (
          <div className="flex flex-col gap-16 items-center w-full py-8">
            {/* Icon Composition (not covered by config panel) */}
            <div className="w-full flex flex-col gap-8 items-center">
              <div className="flex flex-col items-center gap-1 text-center">
                <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Icon Composition</h3>
                <p className="text-[10px] text-gray-400">Flex layout & spacing tokens — responds to sidebar controls</p>
              </div>
              <div className="flex flex-wrap gap-8 justify-center items-end">
                <div className="flex flex-col items-center gap-3">
                  <Button {...common} variant={variantAs} loading={isLoading}>
                    Standard Action
                  </Button>
                  <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">No Icon</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <Button
                    {...common}
                    variant={variantAs}
                    loading={isLoading}
                    leadingIcon={
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    }
                  >
                    Leading Icon
                  </Button>
                  <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">leadingIcon</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <Button
                    {...common}
                    variant={variantAs}
                    loading={isLoading}
                    trailingIcon={
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    }
                  >
                    Trailing Icon
                  </Button>
                  <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">trailingIcon</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <Button
                    {...common}
                    variant={variantAs}
                    loading={isLoading}
                    leadingIcon={
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                        <polyline points="17 21 17 13 7 13 7 21" />
                        <polyline points="7 3 7 8 15 8" />
                      </svg>
                    }
                    trailingIcon={
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    }
                  >
                    Both Icons
                  </Button>
                  <span className="text-[9px] font-mono text-gray-400 uppercase tracking-tighter">Both Slots</span>
                </div>
              </div>
            </div>

            {/* Shadow Variable Overrides */}
            <div className="w-full flex flex-col gap-10 items-center pt-16 border-t border-gray-100 dark:border-gray-800">
              <div className="text-center">
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Shadow Variable Overrides</h3>
                <p className="text-[10px] text-gray-400 mt-1 italic">Runtime CSS custom property injection — proves full customizability</p>
              </div>
              <div className="flex flex-wrap gap-10 justify-center">
                <div className="flex flex-col items-center gap-4">
                  <Button style={{ "--btn-bg": "#f43f5e", "--btn-color": "white" } as React.CSSProperties}>Rose Override</Button>
                  <span className="text-[9px] font-mono text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--btn-bg: #f43f5e</span>
                </div>
                <div className="flex flex-col items-center gap-4">
                  <Button style={{ "--btn-radius": "0px", "--btn-accent": "#1e293b" } as React.CSSProperties}>Industrial</Button>
                  <span className="text-[9px] font-mono text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--btn-radius: 0px</span>
                </div>
                <div className="flex flex-col items-center gap-4">
                  <Button variant="outline" style={{ "--btn-border-width": "3px", "--btn-accent": "#10b981" } as React.CSSProperties}>
                    Emerald Border
                  </Button>
                  <span className="text-[9px] font-mono text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--btn-border-width: 3px</span>
                </div>
                <div className="flex flex-col items-center gap-4">
                  <Button style={{ "--btn-px": "2rem", "--btn-py": "1rem", "--btn-font-size": "1rem" } as React.CSSProperties}>Custom Spacing</Button>
                  <span className="text-[9px] font-mono text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--btn-px / --btn-py</span>
                </div>
              </div>
            </div>
          </div>
        );

      case "IconButton":
        return (
          <div className="flex flex-col gap-12 items-center w-full">
            <div className="flex flex-col gap-6 items-center">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Live Preview</h3>
              <div className="flex gap-4 items-center">
                <IconButton {...common} variant={variantAs} loading={isLoading} aria-label="Action">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </IconButton>
                <IconButton {...common} variant="outline" aria-label="Action">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 19l7-7-7-7M5 12h14" />
                  </svg>
                </IconButton>
              </div>
            </div>

            <div className="flex flex-col gap-8 items-center pt-12 border-t border-gray-100 dark:border-gray-800 w-full">
              <div className="text-center">
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">IconButton Overrides</h3>
              </div>
              <div className="flex gap-8">
                <div className="flex flex-col items-center gap-3">
                  <IconButton style={{ "--icon-btn-bg": "#7c3aed", "--icon-btn-color": "white" } as React.CSSProperties} aria-label="Violet">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </IconButton>
                  <span className="text-[9px] font-mono text-gray-400">--icon-btn-bg</span>
                </div>

                <div className="flex flex-col items-center gap-3">
                  <IconButton variant="ghost" style={{ "--icon-btn-accent": "#f97316" } as React.CSSProperties} aria-label="Orange">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                  </IconButton>
                  <span className="text-[9px] font-mono text-gray-400">--icon-btn-accent</span>
                </div>
              </div>
            </div>
          </div>
        );

      case "Input":
        return (
          <div className="w-full max-w-sm space-y-12">
            <div className="space-y-4">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] text-center">Live Preview</h3>
              <Input {...common} variant={variantAs} label="Email Address" placeholder="alex@example.com" />
              <Input
                {...common}
                variant={variantAs}
                label="Leading Icon"
                placeholder="Search settings..."
                leadingIcon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                }
              />
              <Input
                {...common}
                variant={variantAs}
                label="Trailing Icon"
                placeholder="Password"
                type="password"
                trailingIcon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                }
              />
            </div>
            <div className="space-y-6 pt-12 border-t border-gray-100 dark:border-gray-800">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] text-center">Shadow Overrides</h3>
              <Input label="Custom Background" placeholder="Override --input-bg" style={{ "--input-bg": "var(--color-surface-container-highest)" } as React.CSSProperties} />
              <Input label="Square Input" placeholder="Override --input-radius" style={{ "--input-radius": "0px" } as React.CSSProperties} />
            </div>
          </div>
        );

      case "Icon":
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
                    {/* <Icon variant={variantAs} accent={accent} size={size} >
                      <i className={`ax-icon-${iconName}`} ></i>
                    </Icon> */}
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

      case "Select":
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

      case "CheckBox":
        return (
          <div className="flex flex-col gap-16 items-center w-full py-8">
            {/* Live Preview */}
            <div className="w-full flex flex-col gap-8 items-center">
              <div className="flex flex-col items-center gap-1 text-center">
                <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Live Preview</h3>
                <p className="text-[10px] text-gray-400">Modular Anatomy — Responds to v3 State Logic</p>
              </div>
              <div className="w-full max-w-sm flex justify-center">
                <CheckBox {...common} variant={variantAs} label="Accept Terms & Conditions" hint="You must agree to proceed" onChange={(e) => setIsChecked(e.target.checked)} />
              </div>
            </div>

            {/* Shadow Variable Overrides */}
            <div className="w-full flex flex-col gap-10 items-center pt-16 border-t border-gray-100 dark:border-gray-800">
              <div className="text-center">
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Shadow Variable Overrides</h3>
                <p className="text-[10px] text-gray-400 mt-1 italic">Testing Tier 2 Logic Gates (Public API)</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-2xl justify-items-center">
                <div className="flex flex-col items-center gap-3">
                  <CheckBox label="Square Checkbox" style={{ "--checkbox-radius": "0px" } as React.CSSProperties} />
                  <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--checkbox-radius: 0px</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <CheckBox label="Custom Accent Color" checked readOnly style={{ "--checkbox-accent": "#ec4899" } as React.CSSProperties} />
                  <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--checkbox-accent: #ec4899</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <CheckBox label="Large Size Override" style={{ "--checkbox-size": "32px", "--checkbox-icon-size": "32px" } as React.CSSProperties} />
                  <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--checkbox-size: 32px</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <CheckBox label="Custom Border Color" style={{ "--checkbox-border-color": "var(--color-info)" } as React.CSSProperties} />
                  <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--checkbox-border-color</span>
                </div>
              </div>
            </div>
          </div>
        );

      case "RadioButton":
        return (
          <div className="flex flex-col gap-12 items-center w-full py-8">
            <div className="w-full flex flex-col gap-8 items-center">
              <div className="flex flex-col items-center gap-1 text-center">
                <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Live Preview</h3>
                <p className="text-[10px] text-gray-400">Standard Radio Button Group — Responds to Sidebar Controls</p>
              </div>
              <div className="w-full max-w-sm space-y-4">
                <RadioButton
                  {...common}
                  variant={variantAs}
                  label="Option A: Default Selection"
                  hint={isError ? undefined : "Choose this option as your primary selection"}
                  name="radio-showcase-group"
                  value="a"
                  checked={isChecked || undefined}
                />
                <RadioButton
                  {...common}
                  variant={variantAs}
                  label="Option B: Alternative Choice"
                  hint={isError ? undefined : "Choose this option for alternative configuration"}
                  name="radio-showcase-group"
                  value="b"
                  checked={isChecked ? false : undefined}
                />
              </div>
            </div>

            {/* Shadow Variable Overrides */}
            <div className="w-full flex flex-col gap-10 items-center pt-16 border-t border-gray-100 dark:border-gray-800">
              <div className="text-center">
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Shadow Variable Overrides</h3>
                <p className="text-[10px] text-gray-400 mt-1 italic">Testing Tier 2 Logic Gates (Public API)</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-2xl justify-items-center">
                <div className="flex flex-col items-center gap-3">
                  <RadioButton label="Square Radio Button" style={{ "--radio-radius": "4px" } as React.CSSProperties} checked />
                  <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--radio-radius: 4px</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <RadioButton label="Custom Accent Color" checked style={{ "--radio-accent": "#ec4899" } as React.CSSProperties} />
                  <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--radio-accent: #ec4899</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <RadioButton label="Large Size Override" checked style={{ "--radio-size": "32px", "--radio-inner-size": "16px" } as React.CSSProperties} />
                  <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--radio-size: 32px</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <RadioButton label="Custom Border Color" style={{ "--radio-border-color": "var(--color-info)" } as React.CSSProperties} />
                  <span className="text-[9px] font-mono text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">--radio-border-color</span>
                </div>
              </div>
            </div>
          </div>
        );

      case "Switch":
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

      case "Avatar":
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
                  size={size as "sm" | "md" | "lg"}
                  variant={variant as "default" | "outline" | "ghost"}
                  accent={accent as any}
                  status={isDisabled ? undefined : "online"}
                  disabled={isDisabled}
                  isInteractive={isInteractive}
                />
                <Avatar
                  name="Jane Doe"
                  size={size as "sm" | "md" | "lg"}
                  variant={variant as "default" | "outline" | "ghost"}
                  accent={accent as any}
                  status={isDisabled ? undefined : "away"}
                  disabled={isDisabled}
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


      case "Slider":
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
                  accent={accent as any}
                  size={size as "sm" | "md" | "lg"}
                  disabled={isDisabled}
                  error={isError ? "Value exceeds safe operating limits" : undefined}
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

      case "ProgressBar":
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

      case "Spinner":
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

      case "Tooltip":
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
                  accent={accent as any}
                  size={size as any}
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

      case "Chip":
        return (
          <div className="w-full max-w-md space-y-12">
            <div className="space-y-6 flex flex-col items-center">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Live Preview</h3>
              <div className="flex flex-wrap gap-4 justify-center">
                <Chip {...common} error={isError} variant={variantAs} label="Standard Chip" />
                <Chip
                  {...common}
                  error={isError}
                  variant={variantAs}
                  label="With Leading Icon"
                  leadingIcon={<ConfirmIcon size="sm" />}
                />
                <Chip
                  {...common}
                  error={isError}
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

      default:
        return (
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="text-4xl">🏗️</div>
            <p className="text-gray-500">Preview logic for {activeComponent} is being migrated.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf9] dark:bg-[#020617] transition-colors duration-500">
      <div className="flex flex-col lg:flex-row h-screen overflow-hidden">
        {/* --- SIDEBAR --- */}
        <aside className="w-full lg:w-72 border-b lg:border-r border-gray-100 dark:border-gray-800 flex flex-col z-50 transition-colors" style={{ backgroundColor: "var(--color-surface)" }}>
          <div className="p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20">A</div>
              <h1 className="text-lg font-black tracking-tight text-gray-900 dark:text-white uppercase">Axiom</h1>
            </div>

            <nav className="space-y-1">
              <button
                onClick={() => setActiveTab("Components")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === "Components" ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400" : "text-gray-500 hover:bg-gray-50 dark:hover:bg-white/5"}`}
              >
                <span className="opacity-50">🧩</span> Components
              </button>
              <button
                onClick={() => setActiveTab("Tokens")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === "Tokens" ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400" : "text-gray-500 hover:bg-gray-50 dark:hover:bg-white/5"}`}
              >
                <span className="opacity-50">💎</span> Design Tokens
              </button>
            </nav>
          </div>

          <div className="flex-1 overflow-y-auto px-6 pb-8">
            {activeTab === "Components" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-left-2 duration-300">
                <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">Library</h2>
                <div className="grid grid-cols-1 gap-1">
                  {COMPONENTS.map((name) => (
                    <button
                      key={name}
                      onClick={() => setActiveComponent(name)}
                      className={`w-full text-left px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeComponent === name ? "text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/5 translate-x-1" : "text-gray-500 hover:text-gray-900 dark:hover:text-white"}`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-gray-100 dark:border-gray-800">
            <ThemeToggle />
          </div>
        </aside>

        {/* --- MAIN CONTENT --- */}
        <main className="flex-1 overflow-y-auto scroll-smooth transition-colors" style={{ backgroundColor: "var(--color-background)" }}>
          <div className="max-w-5xl mx-auto p-12">
            {activeTab === "Components" ? (
              <div className="space-y-12 animate-in fade-in duration-500">
                <header className="space-y-2">
                  <h2 className="text-4xl font-black tracking-tighter text-gray-900 dark:text-white">{activeComponent}</h2>
                  <p className="text-gray-500 dark:text-gray-400 font-medium">Standard interface element with v3 logic gates.</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                  {/* Preview Area - Fixed Trimming & Theme Sync */}
                  <section
                    className="lg:col-span-2 min-h-[600px] rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-2xl shadow-black/[0.02] flex items-center justify-center p-12 relative overflow-visible transition-colors duration-500"
                    style={{ backgroundColor: "var(--color-surface-container-low)" }}
                  >
                    <div
                      className="absolute inset-0 opacity-[0.03] dark:opacity-[0.08]"
                      style={{ backgroundImage: "radial-gradient(circle, #4f46e5 1px, transparent 1px)", backgroundSize: "32px 32px" }}
                    />
                    <div className="relative z-10 w-full flex justify-center">{renderActiveComponent()}</div>
                  </section>

                  {/* Controls Area */}
                  <section className="space-y-8 p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 transition-colors" style={{ backgroundColor: "var(--color-surface-container)" }}>
                    <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Configuration</h3>

                    <div className="space-y-6">
                      <div className={`space-y-3 ${isControlDisabled("accent") ? "opacity-30 pointer-events-none" : ""}`}>
                        <label className="text-[10px] font-bold text-gray-500 uppercase">Accent</label>
                        <select
                          value={accent}
                          onChange={(e) => setAccent(e.target.value)}
                          disabled={isControlDisabled("accent")}
                          className="w-full bg-gray-50 dark:bg-white/5 border-none p-3 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                          <option value="primary">Primary</option>
                          <option value="secondary">Secondary</option>
                          {activeComponent !== "Avatar" && (
                            <>
                              <option value="success">Success</option>
                              <option value="info">Info</option>
                              <option value="warning">Warning</option>
                              <option value="danger">Danger</option>
                            </>
                          )}
                        </select>
                      </div>

                      <div className={`space-y-3 ${isControlDisabled("position") ? "opacity-30 pointer-events-none" : ""}`}>
                        <label className="text-[10px] font-bold text-gray-500 uppercase">Position</label>
                        <select
                          value={position}
                          onChange={(e) => setPosition(e.target.value)}
                          disabled={isControlDisabled("position")}
                          className="w-full bg-gray-50 dark:bg-white/5 border-none p-3 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                          <option value="top">Top</option>
                          <option value="bottom">Bottom</option>
                          <option value="left">Left</option>
                          <option value="right">Right</option>
                        </select>
                      </div>

                      <div className={`space-y-3 ${isControlDisabled("size") ? "opacity-30 pointer-events-none" : ""}`}>
                        <label className="text-[10px] font-bold text-gray-500 uppercase">Size</label>
                        <div className="flex bg-gray-50 dark:bg-white/5 p-1 rounded-xl">
                          {["sm", "md", "lg"].map((s) => (
                            <button
                              key={s}
                              disabled={isControlDisabled("size")}
                              onClick={() => setSize(s)}
                              className={`flex-1 py-2 text-[10px] font-black uppercase rounded-lg transition-all ${size === s ? "bg-white dark:bg-white/10 text-blue-600 dark:text-blue-400 shadow-sm" : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"}`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className={`space-y-3 ${isControlDisabled("variant") ? "opacity-30 pointer-events-none" : ""}`}>
                        <label className="text-[10px] font-bold text-gray-500 uppercase">Variant</label>
                        <select
                          value={variant}
                          onChange={(e) => setVariant(e.target.value)}
                          disabled={isControlDisabled("variant")}
                          className="w-full bg-gray-50 dark:bg-white/5 border-none p-3 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                          <option value="default">Solid / Default</option>
                          <option value="outline">Outline</option>
                          <option value="ghost">Ghost</option>
                        </select>
                      </div>

                      <div className="pt-4 grid grid-cols-2 gap-4">
                        <label className={`flex items-center gap-3 cursor-pointer select-none ${isControlDisabled("loading") ? "opacity-30 pointer-events-none" : ""}`}>
                          <input
                            type="checkbox"
                            checked={isLoading}
                            onChange={() => setIsLoading(!isLoading)}
                            disabled={isControlDisabled("loading")}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">Loading</span>
                        </label>
                        <label className={`flex items-center gap-3 cursor-pointer select-none ${isControlDisabled("disabled") ? "opacity-30 pointer-events-none" : ""}`}>
                          <input
                            type="checkbox"
                            checked={isDisabled}
                            onChange={() => setIsDisabled(!isDisabled)}
                            disabled={isControlDisabled("disabled")}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">Disabled</span>
                        </label>
                        <label className={`flex items-center gap-3 cursor-pointer select-none ${isControlDisabled("error") ? "opacity-30 pointer-events-none" : ""}`}>
                          <input
                            type="checkbox"
                            checked={isError}
                            onChange={() => setIsError(!isError)}
                            disabled={isControlDisabled("error")}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">Error</span>
                        </label>
                        <label className={`flex items-center gap-3 cursor-pointer select-none ${isControlDisabled("readOnly") ? "opacity-30 pointer-events-none" : ""}`}>
                          <input
                            type="checkbox"
                            checked={isReadOnly}
                            onChange={() => setIsReadOnly(!isReadOnly)}
                            disabled={isControlDisabled("readOnly")}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">Read Only</span>
                        </label>
                        <label className={`flex items-center gap-3 cursor-pointer select-none ${isControlDisabled("checked") ? "opacity-30 pointer-events-none" : ""}`}>
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => setIsChecked(!isChecked)}
                            disabled={isControlDisabled("checked")}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">Checked</span>
                        </label>
                        <label className={`flex items-center gap-3 cursor-pointer select-none ${isControlDisabled("indeterminate") ? "opacity-30 pointer-events-none" : ""}`}>
                          <input
                            type="checkbox"
                            checked={isIndeterminate}
                            onChange={() => setIsIndeterminate(!isIndeterminate)}
                            disabled={isControlDisabled("indeterminate")}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">Indeterminate</span>
                        </label>
                        <label className={`flex items-center gap-3 cursor-pointer select-none ${isControlDisabled("selected") ? "opacity-30 pointer-events-none" : ""}`}>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => setIsSelected(!isSelected)}
                            disabled={isControlDisabled("selected")}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">Selected</span>
                        </label>
                        <label className={`flex items-center gap-3 cursor-pointer select-none ${isControlDisabled("interactive") ? "opacity-30 pointer-events-none" : ""}`}>
                          <input
                            type="checkbox"
                            checked={isInteractive}
                            onChange={() => setIsInteractive(!isInteractive)}
                            disabled={isControlDisabled("interactive")}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">Interactive</span>
                        </label>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            ) : (
              renderTokens()
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DesignSystemShowcase;
