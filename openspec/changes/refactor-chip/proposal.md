## Why

The current Chip component styling in the CSS core contains a critical architectural violation: its selected state (`.ax-chip--selected`) hardcodes primary container colors instead of dynamically cascading based on the active accent (violating Rule 17's Variable-only Variant Mandate). Furthermore, the React package completely lacks a local modular stylesheet (`Chip.css`), contains a stray duplicate file (`Chips.tsx`), does not support native HTML element attributes (such as custom `style` or global attributes), and has a naming mismatch between the prop `accent="error"` and the core CSS modifier class `.ax-chip--accent-danger`. Migrating the Chip component to the Axiom-UI v3 foundations ensures proper token-driven selected state scaling, native HTML extensibility, and 100% stylelint compliance.

## What Changes

- **React Component Refactoring**: Update `Chip.tsx` to extend native HTML `div` attributes, support inline style customization, map the `error` accent value to `danger` for seamless BEM modifier class generation, and spread `...rest` props.
- **Link React Styles**: Create `packages/react/src/components/Chip/Chip.css` to cleanly `@import` the core SMACSS rules, resolving duplicate and legacy monolithic structures.
- **Enforce Accent-aware Selection (Rule 17)**: Update `chip.states.css` to dynamically derive background, color, and border-colors from `--ax-chip-accent` and `--ax-chip-on-accent` during selection, enabling custom-accent chips to select correctly.
- **Cleanup Duplicate Files**: Delete the duplicate file `packages/react/src/components/Chip/Chips.tsx` which is not imported or exported in the workspace.

## Capabilities

### New Capabilities
- `axiom-ui-chip`: Refactor the visual behavior and class structure of the Chip component to align with the Axiom-UI v3 SMACSS architecture, enforcing strict tiered custom properties and accent-aware selection states.

### Modified Capabilities
<!-- None: this is a new capability definition since no axiom-ui-chip.md spec file exists yet -->

## Impact

- **Affected Code**: `packages/css-core/src/components/chip/*`, `packages/react/src/components/Chip/*`, `apps/showcase/src/DesignSystemShowcase.tsx`.
- **APIs**: Stable React API contract extending standard HTML `div` attributes.
- **Stylelint/CI-CD**: Fixes all BEM and design token violations across Chip styles.
