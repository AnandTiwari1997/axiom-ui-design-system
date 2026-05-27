# Axiom-UI: Slider Specification

## Overview

The Slider is an interactive, linear control that allows users to select a single value or progress level from a specified range. It provides granular numerical adjustments with instant visual feedback via a filled track, a draggable handle (thumb), and a hovering tooltip. To guarantee absolute compliance with WAI-ARIA accessibility standards, the control wraps a native range input element, supporting full keyboard navigation (Arrow keys, Home, End) and high-contrast styling across different rendering agents.

---

## 1. Anatomy

A compliant Axiom-UI Slider MUST consist of:

- **Root (`.ax-slider`)**: The flex-column layout container distributing the header, control area, and footer.
  - **Header (`.ax-slider__header`)**: The top flex container aligning typography labels and current value readouts.
    - **Label (`.ax-slider__label`)**: The primary text label indicating the purpose of the slider.
    - **Value (`.ax-slider__value`)**: The monospaced numerical readout displaying the currently active value.
  - **Control Wrapper (`.ax-slider__control-wrapper`)**: The relative-positioned touch target anchoring the track, fill, thumb, and native range element.
    - **Track (`.ax-slider__track`)**: The full-length horizontal bar indicating the total value range path.
    - **Fill (`.ax-slider__fill`)**: The colored segment spanning from the left boundary to the active thumb position, indicating progress.
    - **Thumb (`.ax-slider__thumb`)**: The sliding circular toggle head denoting the exact value selection.
    - **Native Input (`.ax-slider__input`)**: The visually hidden, full-width native range input (`<input type="range">`) that captures focus and handles logical values.
    - **Tooltip (`.ax-slider__tooltip`)**: The floating popover indicating the precise numeric value positioned above the thumb during user interaction.
  - **Footer (`.ax-slider__footer`)**: The bottom flex container grouping support messages.
    - **Hint (`.ax-slider__hint`)**: Secondary descriptive or unit information.
    - **Error (`.ax-slider__error`)**: Critical warning message containing validation feedback.

---

## 2. Properties (Prop Contract)

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `default \| outline` | `default` | `outline` variants keep the thumb background clear or white rather than matching the active accent fill color. |
| `size` | `sm \| md \| lg` | `md` | Scales track height, thumb diameter, typography labels, and margins. |
| `accent` | `primary \| secondary \| success \| warning \| danger \| info` | `primary` | Dictates semantic coloring of the progress track fill, focus halos, and thumb boundaries. |
| `label` | `string` | `undefined` | Primary text label displayed above the track. |
| `value` | `number` | `0` | The current value of the slider. |
| `min` | `number` | `0` | Minimum allowed value of the slider range. |
| `max` | `number` | `100` | Maximum allowed value of the slider range. |
| `step` | `number` | `1` | Stepping increment of the slider values. |
| `hint` | `string` | `undefined` | Supporting information displayed below the track. |
| `error` | `string` | `undefined` | Validation warning text; when present, it overrides the hint text. |
| `disabled` | `boolean` | `false` | Sets the component to an inactive state, reducing overall opacity and blocking interactions. |

---

## 3. Visual & Behavioral Standards

### 3.1 Value Tracking & Progress Fill

- **Track Fill**: The filled segment of the slider track SHALL extend continuously from the absolute left margin of the track path up to the horizontal center of the sliding thumb, visually indicating the selected portion of the range.
- **Dynamic Translation**: As the user drags the control or adjusts it via keyboard navigation, both the thumb and the background progress fill SHALL translate horizontally in perfect real-time synchronization with the logical value.
- **Value Readout**: The numeric display in the header SHALL format the current value using a monospaced typeface to prevent layout jitter or horizontal shifting of text labels as numbers change.

### 3.2 Variant Configurations

- **Default Variant**: The sliding thumb's background and outer border SHALL match the active semantic progress color, establishing a solid, unified visual handle.
- **Outline Variant**: The sliding thumb's background SHALL remain white or neutral container-colored, while its outer border takes the active semantic progress color, providing a lighter, hollow design aesthetic.

### 3.3 Motion, Press & Tooltip Behaviors

- **Tactile Scaling (Press)**: When the user initiates a press or active drag on the control area, the sliding thumb SHALL expand slightly in size. This tactile squash-and-stretch simulation provides clear physical feedback that the handle is actively engaged. The thumb SHALL return to its baseline scale instantly when released.
- **Tooltip Visibility**: The numeric tooltip, positioned above the sliding thumb, SHALL remain hidden and fully transparent by default. Upon hovering or actively dragging the control, the tooltip SHALL instantly transition to be fully opaque and visible, tracking the thumb's horizontal position. It SHALL fade out and hide once the hover or active dragging ceases.

### 3.4 Focus & Interaction States

- **Hover**: Hovering over the active track area SHALL subtly darken the track path background and trigger the tooltip to fade into view.
- **Focus**: When keyboard navigation captures focus on the hidden native range input, a dual-layered, concentric focus halo SHALL render around the sliding thumb. This consists of a thin neutral gap/ring surrounded by a soft, glowing halo matching the active semantic color.

### 3.5 Validation & Terminal States

- **Error State**: The progress track fill, primary label text, value display, hint text, and any validation messages SHALL immediately transition to the global warning/danger color. The error styling MUST override standard focus/hover states to maintain warning fidelity.
- **Disabled State**: The entire component (labels, track, fill, thumb, and values) SHALL have its visual density significantly reduced (faded opacity). All cursor pointer actions, hover tooltips, click behaviors, tactile scaling, and focus capabilities SHALL be completely suppressed. The active fill and sliding thumb colors SHALL drop to a neutral stone/gray, indicating the component is entirely inert.
