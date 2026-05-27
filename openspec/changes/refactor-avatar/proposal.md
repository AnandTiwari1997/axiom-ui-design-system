## Why

The current Avatar component implementation in the React package suffers from a monolithic CSS structure that duplicates styles and is not modularized. This leads to code redundancy, high selector specificity coupling, and numerous stylelint violations (such as hardcoded values for active scale, focus outlines, and BEM selector discrepancies). By refactoring the Avatar component, we migrate it to the standardized Axiom-UI v3 SMACSS architecture. This aligns the styling with the strict **Rule 17 (Variable-only Variant Mandate)**, eliminates redundant styles, and guarantees clean, compile-safe, and stylelint-compliant CSS core packages.

## What Changes

- **CSS Core Migration**: Migrate original monolithic Avatar styles from `packages/react/src/components/Avatar/Avatar.css` into a clean, modularized 7-file SMACSS architecture inside `packages/css-core/src/components/avatar/`.
- **Variable-only Variant Architecture**: Remove any selector composition or hardcoded active state/focus behavior. Re-architect all visual and interaction changes to cascade purely using CSS Custom Properties (Tier 1 private and Tier 2 public logic gates).
- **React Component Refactoring**: Modify `Avatar.tsx` to handle classes and styling cleanly, and clean up `packages/react/src/components/Avatar/Avatar.css` to only `@import` the core modular styles, resolving all stylelint errors.
- **Showcase Update**: Verify visual fidelity and support for semantic variables in `apps/showcase/src/DesignSystemShowcase.tsx`.

## Capabilities

### New Capabilities
<!-- None are being introduced; this is a refactoring of an existing component -->

### Modified Capabilities
- `axiom-ui-avatar`: Refactor the visual behavior and class structure of the Avatar component to conform to the Axiom-UI v3 SMACSS architecture, enforcing strict tiered custom properties and the Variable-only Variant Mandate (Rule 17).

## Impact

- **Affected Code**: `packages/css-core/src/components/avatar/*`, `packages/react/src/components/Avatar/Avatar.tsx`, `packages/react/src/components/Avatar/Avatar.css`, `apps/showcase/src/DesignSystemShowcase.tsx`.
- **APIs**: The component API contract remains stable but ensures complete alignment with semantic variables and layout positioning.
- **Stylelint/CI-CD**: Fixes stylelint violations, bringing the Avatar component files to 100% compilation and linting compliance.
