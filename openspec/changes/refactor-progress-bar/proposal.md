## Why

The Progress Bar component is currently split between legacy styling inside the React wrapper package (`ProgressBar.css`) and a partially incomplete core CSS-core component that is not yet integrated into the global stylesheet compilation bundle (`packages/css-core/src/index.css`). There are naming differences in state classes (e.g., BEM modifiers like `--disabled` vs logical utility classes like `.is-disabled`) and behavioral mismatches in interactive transitions. Refactoring the Progress Bar consolidates its structural styling into the global Axiom-UI v3 architecture, standardizes behavioral states, and ensures the component satisfies our strict quality standards.

## What Changes

* **Styling Integration**: Fully integrate the Progress Bar core CSS components inside the main `@axiom-ui/css-core` bundle (`packages/css-core/src/index.css`).
* **Token Standardization**: Restructure `progress-bar.tokens.css` to define the complete component token vocabulary (e.g., heights, border radii, track and fill colors) conforming to the Axiom-UI v3 design system.
* **Layout and Base Refinement**: Rationalize layout rules and structural properties between `progress-bar.base.css` and `progress-bar.layout.css` to clean up duplicate declarations.
* **BEM Modifier Alignment**: Align state styles inside `progress-bar.states.css` and `progress-bar.interactions.css` with the flat BEM selector contract (e.g., `--disabled`, `--indeterminate`, `--error`) mapped in the specification.
* **Legacy Stylesheet Deletion**: Safely delete the redundant legacy `/packages/react/src/components/ProgressBar/ProgressBar.css` file to prevent styled code duplication.
* **Accents & Variants Verification**: Verify accent mappings (`primary`, `secondary`, `success`, `warning`, `info`, `danger`) and sizing configurations in the showcase environment.

## Capabilities

### New Capabilities
*None.*

### Modified Capabilities
* `axiom-ui-progress-bar`: Standardize progress track/fill styling, state classes, accessibility parameters, auto-success transitions, and hover behaviors into a decoupled, unified specification.

## Impact

* **`packages/css-core`**: Adding progress-bar to index.css and editing component sheets (`progress-bar.*.css`).
* **`packages/react`**: Removing the legacy `ProgressBar.css` stylesheet. No changes to public component APIs are expected.
* **`apps/showcase`**: Renders updated core styles dynamically via index.css import cascade.
