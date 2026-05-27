## Why

The current React Tooltip component needs to be refactored to align with the Axiom UI v3 standards and synchronize fully with the CSS Core SMACSS architecture. It currently has duplicate styles, lacks a complete tokenization system using the shadow variable pattern, and has opportunities to enhance WCAG 2.1 AA accessibility (e.g., keyboard focus triggers, positioning safety, and motion-reducing media query overrides). Refactoring this component will eliminate technical debt, ensure robust styling overrides, and deliver a premium, theme-aware interactive experience.

## What Changes

- Refactor the React Tooltip component (`packages/react/src/components/Tooltip/Tooltip.tsx` and `Tooltip.css`) to consume the standardized core SMACSS tokens and class conventions, removing monolithic styles.
- Enforce full tokenization of all visual properties using the shadow variable pattern (`--ax-private-tooltip-*` for private implementation and `--ax-tooltip-*` for public API customization).
- Ensure high-contrast and seamless theme-aware styling for both light and dark modes, defaulting to a premium dark slate styling when no accent is specified.
- Implement WCAG 2.1 AA compliant accessibility including proper aria roles (`role="tooltip"`), pointer-events suppression on the tooltip container to allow click-throughs, and layout positioning drift.
- Support responsive size scaling (`sm | md | lg`), placement orientations (`top | bottom | left | right`), and semantic accents (`primary | success | warning | danger | info`).
- Add comprehensive examples and testing in the Design System Showcase to validate component behavior under different sizes, positions, accents, and forced visibilities.

## Capabilities

### New Capabilities

### Modified Capabilities
- `axiom-ui-tooltip`: Refactoring the component to follow the 7-file SMACSS architecture, enforcing tokenization, aligning React and CSS core APIs, and improving accessibility requirements.

## Impact

- `packages/css-core/src/components/tooltip/*`
- `packages/react/src/components/Tooltip/*`
- Design System Showcase (Tooltip examples)
