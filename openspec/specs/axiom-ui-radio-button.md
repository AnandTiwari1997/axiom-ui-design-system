# Axiom-UI: RadioButton Specification

## Overview

The RadioButton component allows users to select a single, mutually exclusive option from a predefined set of choices. It provides clear visual feedback across active, hover, keyboard focus, validation error, and disabled states.

## 1. Anatomy

A compliant Axiom-UI RadioButton MUST consist of:

- **Root (`.ax-radio`)**: The main `<label>` container wrapping all elements and managing layout.
- **Input (`.ax-radio__input`)**: Visually hidden native `<input type="radio">` handling logical selection.
- **Control (`.ax-radio__control`)**: The custom visual circle element.
  - **Dot (`.ax-radio__dot`)**: The inner indicator circle representing the selection state.
- **Content (`.ax-radio__content`)**: A flex-column wrapper for layout alignment of text blocks.
  - **Label (`.ax-radio__label`)**: Primary descriptive text.
  - **Hint (`.ax-radio__hint`)**: Secondary muted helper text.
  - **Error (`.ax-radio__error`)**: Validation feedback text (overrides hint spacing).

_(Note: Text elements are structured to be progressively replaced by global typography utilities `.u-label`, `.u-hint`, `.u-error-content`)_

## 2. Properties (Prop Contract)

| Prop       | Type                                                           | Default     | Description                                                                     |
| :--------- | :------------------------------------------------------------- | :---------- | :------------------------------------------------------------------------------ |
| `variant`  | `default \| outline`                                           | `default`   | Defines the fill logic: `default` fills the inner dot; `outline` fills the box. |
| `size`     | `sm \| md \| lg`                                               | `md`        | Sets the overall height, text sizing, and spacing of the component.            |
| `accent`   | `primary \| secondary \| success \| warning \| danger \| info` | `primary`   | The semantic color accent applied during active selection and hover highlights. |
| `label`    | `string`                                                       | `undefined` | Primary text label placed next to the control.                                  |
| `hint`     | `string`                                                       | `undefined` | Secondary helper text placed below the label.                                   |
| `error`    | `string`                                                       | `undefined` | Validation warning text (hides/overrides the hint).                             |
| `disabled` | `boolean`                                                      | `false`     | Disables all pointer inputs and reduces component opacity.                      |
| `checked`  | `boolean`                                                      | `false`     | Marks the current radio option as selected.                                     |

## 3. Visual & Behavioral Standards

### 3.1 Checked State Behavior

- **Selection Dot**: When checked, the inner selection dot SHALL scale up into place and become fully opaque. The outer border SHALL shift to the selected semantic `accent` color.
- **Default Variant**: Under the `default` styling, the control background SHALL remain neutral (white/transparent), and the inner dot SHALL take the selected `accent` color.
- **Outline Variant**: Under the `outline` styling, the control background SHALL fill completely with the selected `accent` color, and the inner dot SHALL render in solid white.

### 3.2 Hover & Focus Interactions

- **Hover**: When hovered, the outer border color SHALL visually darken, and the control SHALL display a subtle, low-elevation shadow ring.
  - If the radio option is checked, the interactive hover shadow SHALL dynamically mix with the active `accent` color for a themed glow.
- **Focus**: When navigated via keyboard, the component SHALL display a high-contrast, dual-layered focus ring consisting of an inner white ring and a wider outer ring matching the active `accent` color.

### 3.3 Validation & Terminal States

- **Error State**: If a validation error is present, the control border, text label, and interactive shadows SHALL shift to the system error/danger color. The error state SHALL override all standard hover and focus color treatments.
- **Disabled State**: When disabled, the entire component's opacity SHALL be significantly reduced to convey inactive status. All pointer events (clicking, hovering, focusing) SHALL be completely blocked, and the cursor style SHALL shift to indicate that interaction is disallowed.
