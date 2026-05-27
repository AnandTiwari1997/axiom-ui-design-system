## Why

The current `RadioButton` component is implemented as a legacy monolithic stylesheet (`RadioButton.css`) with hardcoded visual variables and styling logic. This implementation violates the Axiom-UI v3 architectural principles, lacks modular SMACSS organization (the 7-file rule), and does not leverage the Tiered Shadow Variable Pattern for runtime customizations. Refactoring the component resolves this technical debt, ensuring standard compliance, full accessibility, and strict consistency across the design system.

## What Changes

* **Architecture Refactor**: Relocate and decompose the single stylesheet into the modular 7-file structure under `packages/css-core/src/components/radio-button/` complying with SMACSS guidelines.
* **Tiered Shadow Variable Pattern**: Introduce local internal modifiable Tier 1 variables (`--ax-private-radio-*`) and public Tier 2 logic gate override variables (`--ax-radio-*`) to allow flexible runtime overrides.
* **Component Parity & Shared Utilities**: Update the React `RadioButton` implementation to leverage shared `<Label />`, `<Hint />`, and `<ErrorMessage />` components, reducing code duplication and standardizing vertical alignment and margins.
* **Contrast & State Gating**: Clean up interactive states, ensuring focus-visible rings are fully accessible and hover states utilize safe `@media (hover: hover)` media queries.

## Capabilities

### New Capabilities

_None._

### Modified Capabilities

- `axiom-ui-radio-button`: Refactor the RadioButton component styles, layout, variables, and states to adhere to Axiom-UI v3 architectural standards without altering the behavioral requirements specified in the spec.

## Impact

* **Modified files**:
  * `packages/react/src/components/RadioButton/RadioButton.tsx` (Adopt shared utilities, standardized class modifiers)
  * `packages/react/src/components/RadioButton/RadioButton.css` (Legacy stylesheet replacement)
* **New files**:
  * `packages/css-core/src/components/radio-button/radio-button.tokens.css`
  * `packages/css-core/src/components/radio-button/radio-button.base.css`
  * `packages/css-core/src/components/radio-button/radio-button.layout.css`
  * `packages/css-core/src/components/radio-button/radio-button.variants.css`
  * `packages/css-core/src/components/radio-button/radio-button.interactions.css`
  * `packages/css-core/src/components/radio-button/radio-button.states.css`
  * `packages/css-core/src/components/radio-button/index.css`
