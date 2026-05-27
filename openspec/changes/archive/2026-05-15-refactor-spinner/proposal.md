## Why

The Spinner component refactor must now align with the newly established **Axiom-UI 1px Stroke Mandate** to maintain visual consistency with the Icon library. Additionally, we are removing the redundant `progress` state to keep the component focused on its primary indeterminate loading role.

## What Changes

- **Visual Alignment**: Implement a mandatory **1px stroke** for both the track and arc elements.
- **Logic Simplification**: Remove all "Progress" related code; standardize on **Indeterminate** as the default and only state.
- **Token Hygiene**: Implement the `ax-private-` Tier 1 variable pattern for internal logic.
- **State Guarding**: Ensure hover/active states use `:where(:not())` logic and do not interfere with disabled/error states.
- **Source of Truth Sync**: Ensure the 7-file structure strictly implements the requirements in `openspec/specs/axiom-ui-spinner.md`.

## Capabilities

### New Capabilities
- `spinner-1px-stroke`: Enforcement of the 1px stroke weight across all sizes.
- `spinner-logic-gates`: Implementation of the Tiered Shadow Variable pattern.
- `spinner-indeterminate-default`: Standardization on indeterminate rotation logic.

### Modified Capabilities
- `axiom-ui-spinner`: Implementing the master functional spec.
- `axiom-ui-architecture`: Enforcing the 7-file rule.

## Impact

- **Affected Files**: All 7 CSS files in `packages/css-core/src/components_new/spinner/`.
- **Visuals**: Spinner will appear lighter and more geometric, matching the 1px icon standard.
- **Breaking Changes**: Removal of the `progress` state (which was previously unused or redundant).
