# Axiom-UI: CheckBox Specification

## Overview

The CheckBox component allows users to select one or more items from a set, or to turn an option on or off. It supports various states including checked, indeterminate, disabled, and error.

## 1. Anatomy

A compliant Axiom-UI CheckBox MUST consist of:

- **Root (`.ax-checkbox`)**: The main `<label>` container cascading state via shadow variables.
- **Input (`.ax-checkbox__input`)**: Visually hidden native `<input type="checkbox">` handling logical state.
- **Box (`.ax-checkbox__box`)**: The custom visual square container that reacts to states.
  - **Icon (`.ax-checkbox__icon`)**: The SVG checkmark (`polyline`).
  - **Dash (`.ax-checkbox__dash`)**: The horizontal line for the indeterminate state.
- **Content (`.ax-checkbox__content`)**: The flex-column wrapper for text content.
  - **Label (`.ax-checkbox__label`)**: Primary descriptive text.
  - **Hint (`.ax-checkbox__hint`)**: Secondary subtext.
  - **Error (`.ax-checkbox__error`)**: Validation message (overrides hint).

_(Note: Text elements are structured to be progressively replaced by global typography utilities `.u-label`, `.u-hint`, `.u-error-content`)_

## 2. Properties (Prop Contract)

| Prop            | Type                                                           | Default     | Description                                                     |
| :-------------- | :------------------------------------------------------------- | :---------- | :-------------------------------------------------------------- |
| `variant`       | `default \| outline`                                           | `default`   | `outline` inverts the fill logic when checked or indeterminate. |
| `size`          | `sm \| md \| lg`                                               | `md`        | Maps to corresponding spacing and typography tokens.            |
| `accent`        | `primary \| secondary \| success \| warning \| danger \| info` | `primary`   | Semantic color for borders, backgrounds, and shadows.           |
| `label`         | `string`                                                       | `undefined` | Primary text displayed next to the box.                         |
| `hint`          | `string`                                                       | `undefined` | Secondary text displayed below the label.                       |
| `error`         | `string`                                                       | `undefined` | Validation message displayed below the label.                   |
| `disabled`      | `boolean`                                                      | `false`     | Disables interaction and reduces opacity.                       |
| `checked`       | `boolean`                                                      | `false`     | Marks the checkbox as selected.                                 |
| `indeterminate` | `boolean`                                                      | `false`     | Displays a dash instead of a checkmark.                         |

## 3. Visual & Behavioral Standards

### 3.1 Checked & Indeterminate State Behavior

- **Checked**: The background and border SHALL switch to the selected `accent` color. The checkmark icon SHALL become visible and fully opaque.
- **Indeterminate**: Behaves identically to the checked state visually (background and border take the `accent` color), but it SHALL display a horizontal dash instead of a checkmark.
- **Outline Variant**: If the `variant` is set to `outline` and the component is checked or indeterminate, the background SHALL remain transparent/white, and the checkmark/dash icon SHALL take the `accent` color.

### 3.2 Focus & Selection

- **Focus**: When navigated via keyboard, the component SHALL display a dual-layered focus ring consisting of a solid white inner ring and an outer ring matching the `accent` color. The border SHALL also match the `accent` color.
- **Hover**: When hovered, the component's border SHALL visually darken (e.g., to Slate 400) and display a subtle, low-elevation shadow. If the component is already checked, the hover shadow color SHALL dynamically mix with the active `accent` color.

### 3.3 Validation & Terminal States

- **Error State**: The border, label text, and interaction logic SHALL shift to the global error color (Danger/Red). The error state MUST override default hover colors and dynamically mix the error color into the hover shadow.
- **Disabled**: The entire component's opacity SHALL be significantly reduced, and all pointer interactions (click, hover, focus) SHALL be completely disabled.
