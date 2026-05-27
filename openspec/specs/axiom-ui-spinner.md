# Axiom-UI: Spinner Specification

## Overview
The Spinner is a visual indicator signifying an ongoing, indeterminate process. It is designed to be visually consistent with the Axiom-UI Icon system, utilizing a lightweight, geometric aesthetic.

## 1. Anatomy
A compliant Axiom-UI Spinner MUST consist of:
- **Root (`.ax-spinner`)**: Flex container for vertical alignment of visual and labels.
- **Visual (`.ax-spinner__visual`)**: Relative-positioned container for the SVG and feedback icons.
- **SVG (`.ax-spinner__svg`)**: The vector element containing the stroke logic.
- **Track (`.ax-spinner__circle`)**: A 360° background circle indicating the path.
- **Arc (`.ax-spinner__arc`)**: The active, spinning segment.
- **Label (`.ax-spinner__label`)**: Primary status text (Body MD, Medium weight).
- **Hint (`.ax-spinner__hint`)**: Secondary subtext (Label MD, Regular weight).

## 2. Properties (Prop Contract)
| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `size` | `sm \| md \| lg` | `md` | sm: 16px, md: 32px, lg: 48px. |
| `accent` | `primary \| secondary \| success \| warning \| danger \| info` | `primary` | Semantic color of the active arc. |
| `label` | `string` | `undefined` | Optional status text. |
| `hint` | `string` | `undefined` | Optional detail text. |

## 3. Visual & Behavioral Standards

### 3.1 Stroke Fidelity (The 1px Mandate)
- To maintain parity with the Axiom-UI Icon system, the default stroke-width for the Track and Arc SHALL be **1px**.
- The `stroke-linecap` SHALL be `round`.

### 3.2 Indeterminate Animation
- The Spinner is **Indeterminate by default**. It does not support progress percentages.
- **Timing**: 750ms per rotation.
- **Function**: `linear` continuous rotation.
- **Arc Length**: The arc SHALL represent approximately 25-30% of the total circumference.

### 3.3 Interactive States
While primarily passive, the Spinner MUST support subtle feedback if used within interactive containers:
- **Hover**: Increase brightness by 5% (`filter: brightness(1.05)`).
- **Active**: Decrease brightness by 5% (`filter: brightness(0.95)`).

### 3.4 Terminal States
- **Disabled**: Cease animation, set opacity to `var(--opacity-disabled)`, and set `pointer-events: none`.
- **Error**: Cease animation, change arc color to `var(--color-error)`, and render the Error Feedback Icon if provided.

## 4. Architectural Integration
- **Shadow Variables**: Must use the Tiered Shadow Variable pattern with `--ax-private-spinner-*` (Tier 1) and `--ax-spinner-*` (Tier 2).
- **File Structure**: 7-file component architecture mandatory.
- **Selectors**: 100% flat selectors (Rule 280).
