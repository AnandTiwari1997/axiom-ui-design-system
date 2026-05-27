/**
 * Shared prop interface consumed by all component preview panels.
 * These are the "common" props passed down from DesignSystemShowcase's control panel.
 *
 * Fields use `any` to match the original showcase pattern — the control panel
 * stores values as plain strings and the Axiom components accept union literals,
 * so we intentionally bypass strict typing at the showcase boundary.
 */
export interface PreviewCommonProps {
  accent: any;
  size: any;
  disabled: boolean;
  readOnly: boolean;
  checked: boolean;
  indeterminate: boolean;
  loading: boolean;
  error: string | undefined;
  selected: boolean;
}

export interface PreviewComponentProps {
  common: PreviewCommonProps;
  variant: string;
}

export interface SliderPreviewProps extends PreviewComponentProps {
  sliderValue: number;
  setSliderValue: (val: number) => void;
}

export interface ProgressBarPreviewProps extends PreviewComponentProps {
  sliderValue: number;
  setSliderValue: (val: number) => void;
}

export interface SwitchPreviewProps extends PreviewComponentProps {
  isChecked: boolean;
  setIsChecked: (val: boolean) => void;
}

export interface CheckBoxPreviewProps extends PreviewComponentProps {
  setIsChecked: (val: boolean) => void;
}

export interface TooltipPreviewProps extends PreviewComponentProps {
  position: string;
  isChecked: boolean;
}

export interface AvatarPreviewProps extends PreviewComponentProps {
  isInteractive: boolean;
}

export interface IconPreviewProps extends PreviewComponentProps {
  accent: string;
  size: string;
}
