import React, { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import TokensPanel from "./components/TokensPanel";

// Preview Components
import {
  ButtonPreview,
  IconButtonPreview,
  IconPreview,
  InputPreview,
  SelectPreview,
  CheckBoxPreview,
  RadioButtonPreview,
  SwitchPreview,
  AvatarPreview,
  SliderPreview,
  ProgressBarPreview,
  SpinnerPreview,
  TooltipPreview,
  ChipPreview,
} from "./components/previews";
import type { PreviewCommonProps } from "./components/previews";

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

  // Shared common props for all previews
  const common: PreviewCommonProps = {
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

  const renderActiveComponent = () => {
    switch (activeComponent) {
      case "Button":
        return <ButtonPreview common={common} variant={variantAs} />;
      case "IconButton":
        return <IconButtonPreview common={common} variant={variantAs} />;
      case "Icon":
        return <IconPreview variant={variantAs} accent={accent} size={size} common={common} />;
      case "Input":
        return <InputPreview common={common} variant={variantAs} />;
      case "Select":
        return <SelectPreview common={common} variant={variantAs} />;
      case "CheckBox":
        return <CheckBoxPreview common={common} variant={variantAs} setIsChecked={setIsChecked} />;
      case "RadioButton":
        return <RadioButtonPreview common={common} variant={variantAs} />;
      case "Switch":
        return <SwitchPreview common={common} variant={variantAs} isChecked={isChecked} setIsChecked={setIsChecked} />;
      case "Avatar":
        return <AvatarPreview common={common} variant={variantAs} isInteractive={isInteractive} />;
      case "Slider":
        return <SliderPreview common={common} variant={variantAs} sliderValue={sliderValue} setSliderValue={setSliderValue} />;
      case "ProgressBar":
        return <ProgressBarPreview common={common} variant={variantAs} sliderValue={sliderValue} setSliderValue={setSliderValue} />;
      case "Spinner":
        return <SpinnerPreview common={common} variant={variantAs} />;
      case "Tooltip":
        return <TooltipPreview common={common} variant={variantAs} position={position} isChecked={isChecked} />;
      case "Chip":
        return <ChipPreview common={common} variant={variantAs} />;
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
                  {/* Preview Area */}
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
                        {[
                          { key: "loading", label: "Loading", value: isLoading, setter: () => setIsLoading(!isLoading) },
                          { key: "disabled", label: "Disabled", value: isDisabled, setter: () => setIsDisabled(!isDisabled) },
                          { key: "error", label: "Error", value: isError, setter: () => setIsError(!isError) },
                          { key: "readOnly", label: "Read Only", value: isReadOnly, setter: () => setIsReadOnly(!isReadOnly) },
                          { key: "checked", label: "Checked", value: isChecked, setter: () => setIsChecked(!isChecked) },
                          { key: "indeterminate", label: "Indeterminate", value: isIndeterminate, setter: () => setIsIndeterminate(!isIndeterminate) },
                          { key: "selected", label: "Selected", value: isSelected, setter: () => setIsSelected(!isSelected) },
                          { key: "interactive", label: "Interactive", value: isInteractive, setter: () => setIsInteractive(!isInteractive) },
                        ].map(({ key, label, value, setter }) => (
                          <label key={key} className={`flex items-center gap-3 cursor-pointer select-none ${isControlDisabled(key) ? "opacity-30 pointer-events-none" : ""}`}>
                            <input
                              type="checkbox"
                              checked={value}
                              onChange={setter}
                              disabled={isControlDisabled(key)}
                              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">{label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            ) : (
              <TokensPanel />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DesignSystemShowcase;
