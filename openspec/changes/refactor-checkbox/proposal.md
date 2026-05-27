## Why

The current checkbox component needs to be refactored to align with the Axiom UI v3 standards. It currently suffers from hardcoded values, lack of proper dark mode support, and does not strictly follow our 7-file SMACSS architecture. This refactor will eliminate technical debt, improve accessibility, and ensure long-term maintainability.

## What Changes

- Migrate the checkbox component to a strict 7-file SMACSS architecture.
- Fully tokenize all visual properties using the shadow variable pattern.
- Implement proper theme-aware styling for light and dark modes.
- Ensure WCAG 2.1 AA compliant accessibility (keyboard focus, screen reader states).
- Optimize touch targets for mobile responsiveness.

## Capabilities

### New Capabilities

### Modified Capabilities
- `axiom-ui-checkbox`: Refactoring the component to follow the 7-file SMACSS architecture, enforcing tokenization, and improving accessibility requirements.

## Impact

- `packages/css-core/src/components/checkbox/*`
- Design System Showcase (Checkbox examples)
- Any dependent UI components that rely on the checkbox token structure
