# Axiom-UI: Select Specification

## Overview
The Select (Dropdown) component allows users to choose a single option from a collapsible list. It consists of a labeled trigger and a floating menu.

## 1. Anatomy
A compliant Axiom-UI Select MUST consist of:
- **Root (`.ax-select`)**: The main container.
- **Label (`.ax-select__label`)**: Optional descriptive text.
- **Trigger (`.ax-select__trigger`)**: The clickable area.
  - **Value (`.ax-select__value`)**: Current selection or placeholder.
  - **Icon (`.ax-select__icon`)**: A chevron indicating collapse state.
- **Menu (`.ax-select__menu`)**: The floating list container.
- **Option (`.ax-select__option`)**: Individual items.
  - **Option Check (`.ax-select__check`)**: Visual indicator for selection.
- **Hint/Error (`.ax-select__hint`, `.ax-select__error`)**: Contextual feedback.

## 2. Properties (Prop Contract)
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `default \| ghost` | `default` | `ghost` removes borders and lightens background. |
| `size` | `sm \| md \| lg` | `md` | sm: 32px, md: 40px, lg: 48px heights. |
| `accent` | `primary \| secondary \| success \| warning \| danger \| info` | `primary` | Semantic highlight for focus, selection, and icons. |
| `label` | `string` | `undefined` | Displayed above the field. |
| `hint` | `string` | `undefined` | Displayed below the field. |
| `error` | `string` | `undefined` | Validation message (overrides hint). |
| `disabled` | `boolean` | `false` | Disables interaction and reduces opacity. |
| `placeholder` | `string` | `undefined` | Shown when no value is selected. |

## 3. Visual & Behavioral Standards

### 3.1 Opened State Behavior
- **Chevron**: SHALL rotate 180° when the menu is open (`--ax-select-rotation: 180deg`).
- **Menu Entry**: SHALL transition using `opacity` and a slight `translateY` offset (e.g., -8px to 0px).
- **Menu Depth**: SHALL utilize `var(--z-popover)` and `var(--shadow-l3)` for elevation.

### 3.2 Focus & Selection
- **Focus**: The border SHALL change to the `accent` color with a subtle inner shadow.
- **Hover**: SHALL match the Input component behavior. Background SHALL be a `color-mix` of the current background and `var(--color-interaction-surface)` at 5%.
- **Selection**: The active option SHALL display a checkmark icon and use the `accent` color for text.

### 3.3 Validation Logic
- **Error State**: Border, Label, and Icon SHALL change to `var(--color-error)`.
- **Precedence**: The Error state MUST override Hover and Focus colors.

### 3.4 Interaction Guardrails
- **Click Effect**: The Trigger SHALL NOT have any visual "active" or "pressed" effect (No scaling, no brightness filters). It must remain visually static on click.

### 3.5 Spacing & Alignment (Input Parity)
- **Label Gap**: The vertical gap between the Label and the Trigger MUST use `var(--comp-label-gap)`.
- **Hint/Error Gap**: The vertical gap between the Trigger and the Hint/Error MUST use `var(--comp-hint-gap)`.

## 4. Architectural Compliance
The Select component MUST strictly adhere to the global specifications:
- **Architecture**: Follow [axiom-ui-architecture.md](../axiom-ui-architecture.md) (7-file structure, Rule 280, Flat Selectors, `is-` state prefix).
- **Tokens**: Follow [axiom-ui-tokens.md](../axiom-ui-tokens.md) (Tiered Shadow Variable Pattern, Semantic Bridging).
