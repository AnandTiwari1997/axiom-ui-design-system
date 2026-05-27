## Why

The current Select component implementation in Axiom-UI v2 suffers from technical debt including high-specificity hacks (`:where()`), direct child targeting in variants, and inconsistent token bridging. This change refactors the Select component to strictly comply with the Lucid Architect v3 standards and the newly formalized Master Ruleset (Rules 17, 18, 19).

## What Changes

- **7-File Architecture**: Migration of all Select CSS to the standard modular structure (`tokens`, `base`, `layout`, `variants`, `interactions`, `states`, `index`).
- **Variable-only Variants**: Elimination of all child-targeting selectors in `select.variants.css` in favor of local variable overrides (Rule 17).
- **Shadow Variable Expansion**: Implementation of Tiered Shadow Variables for all customizable properties (Rule 18).
- **Semantic Spacing Alignment**: Alignment of Label and Hint spacing with the Input component using promoted global tokens (Rule 19).
- **Specificity Purge**: Removal of discouraged `:where()` wrappers and implementation of standard class-based specificity.
- **Interaction Refinement**: Removal of click-active effects and synchronization of hover logic with Input standards.

## Capabilities

### New Capabilities
- `refactor-select`: Full architectural migration of the Select component to v3 standards.

### Modified Capabilities
- `axiom-ui-select`: Upgrading the Select functional spec to include Rule 17/18/19 compliance and Input parity requirements.

## Impact

- **Affected Files**: `packages/css-core/src/components_new/select/*`, `packages/react/src/components/Select/Select.tsx`.
- **APIs**: No breaking changes to the React prop API, but significant changes to the CSS customization interface (Shadow Variables).
- **Dependencies**: Requires updated `semantic/components.css` for shared spacing tokens.
