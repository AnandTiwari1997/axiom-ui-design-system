## Context

This design focuses on achieving 100% architectural and visual parity for the Spinner component. The primary shift is from a variable-width stroke to a **fixed 1px stroke**, matching the Axiom-UI Icon standard.

## Goals / Non-Goals

**Goals:**
- Implement the **1px Stroke Mandate**.
- Use the **Tiered Shadow Variable Pattern** (LHS/RHS).
- Enforce **Indeterminate-only** logic.
- Ensure **Interaction Guarding** via `:where(:not())`.

**Non-Goals:**
- Supporting partial progress percentages (handled by ProgressBar).
- Dynamic stroke width based on size.

## Decisions

### 1. Fixed Stroke Logic
Instead of using a percentage-based or radius-relative stroke, we will hardcode `--ax-private-spinner-stroke: 1px`.
- **Rationale**: Consistency with the icon system is higher priority than relative thickness. 1px provides a premium, technical feel.

### 2. Standardizing the "Logic Gate"
We will use the `--ax-private-` prefix for all Tier 1 (Modifiable) variables to satisfy the project's Stylelint rules while maintaining the logic gate pattern.

### 3. Removal of Progress State
The `is-progress` and related logic will be deleted from `spinner.states.css`.
- **Rationale**: Avoids confusion with the circular progress bar component and simplifies the CSS footprint.

## Risks / Trade-offs

- **[Risk]** → A 1px stroke might feel too thin on the `lg` size (48px).
- **[Mitigation]** → If visibility is an issue, we can allow a public override `--spinner-stroke`, but the *default* will always be 1px.
