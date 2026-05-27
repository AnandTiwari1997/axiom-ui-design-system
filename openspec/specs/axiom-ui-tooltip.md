# Axiom-UI: Tooltip Specification

## Overview

The Tooltip component provides a brief, informative, non-interactive message that appears when a user hovers over, focuses on, or triggers an element. It visually supports secondary contextual information without cluttering the main viewport. From an accessibility standpoint, it operates as a standard WAI-ARIA `role="tooltip"`, offering keyboard focus triggers and clear visual contrast to ensure high readability.

---

## 1. Anatomy

A compliant Axiom-UI Tooltip MUST consist of:

- **Root (`.ax-tooltip`)**: The absolutely or fixed positioned container coordinating placement, visibility, drop shadows, and scale/opacity transitions.
  - **Content (`.ax-tooltip__content`)**: The visible bubble element displaying the textual message, with appropriate padding, border-radius, background, and typography.
  - **Arrow (`.ax-tooltip__arrow`)**: A small absolute-positioned pointer element that dynamically aligns to point toward the triggering element.

---

## 2. Properties (Prop Contract)

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `content` | `ReactNode` | `undefined` | The descriptive message or node displayed inside the tooltip content bubble. |
| `position` | `top \| bottom \| left \| right` | `top` | Defines the alignment and placement orientation relative to the trigger element. |
| `size` | `sm \| md \| lg` | `md` | Scales the padding, typography, max-width, and pointer arrow size. |
| `accent` | `primary \| success \| warning \| danger \| info` | `undefined` | Optional semantic background and color theme. If omitted, uses default high-contrast dark style. |
| `opened` | `boolean` | `false` | Force-opens or hides the tooltip programmatically (overriding hover/focus triggers). |

---

## 3. Visual & Behavioral Standards

### 3.1 Placement & Positioning

- **Top Placement**: The tooltip SHALL appear above the trigger element, centered horizontally. The arrow pointer SHALL protrude from the bottom center of the tooltip content bubble, pointing downwards toward the trigger.
- **Bottom Placement**: The tooltip SHALL appear below the trigger element, centered horizontally. The arrow pointer SHALL protrude from the top center of the tooltip content bubble, pointing upwards toward the trigger.
- **Left Placement**: The tooltip SHALL appear to the left of the trigger element, centered vertically. The arrow pointer SHALL protrude from the right center of the tooltip content bubble, pointing rightwards toward the trigger.
- **Right Placement**: The tooltip SHALL appear to the right of the trigger element, centered vertically. The arrow pointer SHALL protrude from the left center of the tooltip content bubble, pointing leftwards toward the trigger.

### 3.2 Visibility & Motion

- **Hidden State (Closed)**: When inactive, the tooltip SHALL be completely invisible, non-interactive, and present zero opacity. It must not block pointer interactions or receive keyboard focus.
- **Triggering (Opening)**: Upon hover or keyboard focus of the trigger element, the tooltip SHALL transition smoothly to become fully visible.
- **Motion Characteristics**: The transition from hidden to visible SHALL utilize a swift scale-up and fade-in animation, accompanied by a subtle translational drift toward its final position. For instance, a top-positioned tooltip should drift slightly upwards as it fades in.
- **Reduced Motion**: If a user has configured system-level preferences to reduce motion, the scale-up and translational animations SHALL be suppressed, and the tooltip SHALL instead transition solely using a swift fade-in opacity change.

### 3.3 Accent Themes

- **Default Theme**: If no accent is specified, the tooltip content bubble and arrow SHALL feature a high-contrast neutral dark background with white or light neutral text.
- **Primary Accent**: The tooltip SHALL feature the primary color as its background, with the designated contrasting text color for readability.
- **Success Accent**: The tooltip SHALL feature the success color as its background, with the designated contrasting text color for readability.
- **Warning Accent**: The tooltip SHALL feature the warning color as its background, with the designated contrasting text color for readability.
- **Danger/Error Accent**: The tooltip SHALL feature the semantic danger/error color as its background, with the designated contrasting text color for readability.
- **Info Accent**: The tooltip SHALL feature the info color as its background, with the designated contrasting text color for readability.

### 3.4 Size Scale

- **Small (sm)**: The tooltip content bubble SHALL employ tight padding and compact, micro-scale typography. The pointer arrow SHALL be scaled down proportionally.
- **Medium (md)**: The tooltip content bubble SHALL employ standard body-level padding and label-scale typography. This is the default scale.
- **Large (lg)**: The tooltip content bubble SHALL employ generous padding, larger body typography, and an expanded maximum width. The pointer arrow SHALL be scaled up proportionally.
