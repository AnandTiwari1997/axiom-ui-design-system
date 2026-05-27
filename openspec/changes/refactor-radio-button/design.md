## Context

The current `RadioButton` component styles exist as a single monolithic CSS file (`packages/react/src/components/RadioButton/RadioButton.css`). This implementation contains several violations of the Axiom-UI v3 guidelines, such as hardcoded design tokens, direct referencing of color primitives (e.g., `--color-slate-400`), non-standard selectors, and lack of component shadow override variables. Refactoring it to the modular 7-file SMACSS architecture and standardizing the React implementation represents a core objective of the design system.

## Goals / Non-Goals

**Goals:**

* **Deconstruct Stylesheet**: Decompose the legacy stylesheet into exactly 7 modular SMACSS component files in `packages/css-core/src/components/radio-button/`.
* **Shadow Variable Pattern**: Define Tier 1 private variables (`--ax-private-radio-*`) and Tier 2 public logic gates (`--ax-radio-*`) on `.ax-radio` to support external runtime overrides.
* **100% Flat Selectors**: Enforce zero nesting (`&`) and limit selector specificity to Stylelint limits `(0, 2, 0)` using `:where()` guards.
* **Adopt Shared Components**: Integrate shared React `<Label />`, `<Hint />`, and `<Error />` utilities to manage sub-elements, ensuring visual consistency and high accessibility.

**Non-Goals:**

* **Functional/Behavioral Changes**: Altering the native HTML checkbox/radio inputs or selection logic.
* **New UI Features**: Adding undocumented variants or sizes beyond `sm`, `md`, and `lg`.

## Decisions

### Decision 1: Modular SMACSS Decomposition (7-File Structure)
* **Rationale**: By splitting the stylesheet, we separate token declarations, structure, visual sizes/accents, browser interactions, and logical validation states.
* **Architecture**:
  1. `radio-button.tokens.css`: Declare all Tier 1/2 properties.
  2. `radio-button.base.css`: Basic DNA, shape, circular control, transition, hit targets.
  3. `radio-button.layout.css`: Flex alignment and gaps.
  4. `radio-button.variants.css`: Sizing (`sm`, `md`, `lg`), variants (`default`, `outline`), and accents.
  5. `radio-button.interactions.css`: Hover, active, focus states utilizing `:where()` to normalize specificity.
  6. `radio-button.states.css`: Logic state modifier overrides (`.is-checked`, `.is-error`, `.is-disabled`).
  7. `index.css`: Cascade composition entrypoint (Rule 280).

### Decision 2: Tiered Shadow Variable Logic Gates
* **Rationale**: Expose local custom properties through logical gates on the `.ax-radio` root to support robust customization:
  ```css
  --ax-radio-accent: var(--radio-accent, var(--ax-private-radio-accent));
  --ax-radio-bg: var(--radio-bg, var(--ax-private-radio-bg));
  --ax-radio-border-color: var(--radio-border-color, var(--ax-private-radio-border-color));
  ```

### Decision 3: Standardizing TSX Sub-elements
* **Rationale**: Replacing local elements with shared `<Label />`, `<Hint />`, and `<Error />` components ensures uniform text properties and alignment, avoiding custom label/hint styling code in component sheets.

## Risks / Trade-offs

* **[Risk]** Specificity conflicts due to nested selectors (e.g. `:has(:checked)`).
  * **Mitigation**: Wrap all complex state pseudo-classes in `:where(...)` to reduce their specificity contribution to `(0, 0, 0)`.
* **[Risk]** Sticky hover states on mobile touch interfaces.
  * **Mitigation**: Wrap all hover styles in `@media (hover: hover)` media queries inside `radio-button.interactions.css`.
