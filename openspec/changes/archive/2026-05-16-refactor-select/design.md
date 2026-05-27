## Context

The Axiom-UI Select component currently uses a monolithic or semi-modular CSS structure that relies on legacy nesting and `:where()` specificity hacks. This leads to maintenance fragility and inconsistent overrides. We are migrating to the **Lucid Architect v3** modular pattern.

## Goals / Non-Goals

**Goals:**
- Implement the 7-file CSS structure (`tokens`, `base`, `layout`, `variants`, `interactions`, `states`, `index`).
- Enforce 100% flat selectors (No nesting, no `&`).
- Implement Tiered Shadow Variables (Tier 1 Internal Logic -> Tier 2 Logic Gates).
- Eliminate all child-targeting in variant classes (Rule 17).
- Align spacing with Input via `semantic/components.css` (Rule 19).

**Non-Goals:**
- Changing the React functional logic (state management/hooks).
- Introducing new functional features (e.g., multi-select) unless strictly required for architectural parity.

## Decisions

### 1. The "Variable-Only" Variant Pattern
- **Decision**: Variant classes (e.g., `.ax-select--size-sm`) will ONLY redefine variables.
- **Rationale**: Complies with Rule 17. By redefining `--ax-private-select-height` in the variant class, the `.ax-select__trigger` element (which consumes that variable) automatically updates without the variant class needing to target it directly. This keeps the selector depth at (0,1,0) or (0,2,0) and prevents specificity collisions.

### 2. Tiered Shadow Variables (LHS/RHS Flow)
- **Decision**: All customization will flow through `--select-*` (Public) -> `--ax-private-select-*` (Private Logic) -> `--ax-select-*` (Final Logic Gate).
- **Rationale**: Complies with Rule 18. This allows users to override any property without knowing the internal implementation details, while providing a safe "read-only" final value for the CSS logic.

### 3. Promoting Shared Spacing to Semantic Layer
- **Decision**: Promoting `label-gap` and `hint-gap` to `components.css`.
- **Rationale**: Complies with Rule 19. Ensures that if the design changes the global spacing for form labels, both Input and Select update simultaneously, maintaining perfect alignment.

## Risks / Trade-offs

- **Risk**: Increased number of variables might slightly impact runtime performance in extremely large forms.
- **Mitigation**: Use `:root` for shared tokens and scope component variables to the `.ax-select` root to limit the style recalculation area.
- **Risk**: Missing a variant class during refactor.
- **Mitigation**: Strict adherence to the "API Parity" rule (Rule 70)—if a variant exists in the React component, it MUST have a corresponding CSS class even if it's the default.
