## Context

The React Slider component is being refactored to align with Axiom UI v3 standards, synchronizing style sheets and layout mechanisms with the core CSS component architecture. It will utilize the strict 7-file SMACSS architecture (`index.css`, `slider.tokens.css`, `slider.base.css`, `slider.layout.css`, `slider.interactions.css`, `slider.states.css`, `slider.variants.css`) in the core layer and export a highly customizable, robust, and accessible wrapper component.

## Goals / Non-Goals

**Goals:**
- Maintain alignment with the strict SMACSS 7-file structure (`index.css`, `slider.tokens.css`, `slider.base.css`, `slider.layout.css`, `slider.interactions.css`, `slider.states.css`, `slider.variants.css`).
- Full CSS tokenization via the shadow variables pattern under the strict LHS/RHS Variable Flow Rule (Rule 12), mapping `--ax-private-slider-*` (Tier 1 LHS) to `--ax-slider-*` (Tier 2 RHS).
- Seamless, high-fidelity dark and light mode support via tiered CSS custom properties.
- Full compliance with WCAG 2.1 AA (keyboard focus visibility, dual-layered concentric focus rings, interaction pointer targets).
- Calibrated kinetic motion physics (mechanical thumb stretch-and-squash on hover/press).
- Complete migration of styles to the core CSS layer, deleting `packages/react/src/components/Slider/Slider.css` to ensure a single source of styling truth.
- Refactor the React `Slider.tsx` to reuse standard core subcomponents (`Label`, `Hint`, `Error`) from the package.

**Non-Goals:**
- Implementing a dual-handle range slider (which is out of scope for the single-value linear control).
- Rewriting the structural HTML/DOM of the Slider component unless required for class name alignment or accessibility attributes.

## Decisions

- **Single Source of Style (CSS Core Migration):** Migrate all styling from the local `Slider.css` in the React package into the core SMACSS files in `packages/css-core/src/components/slider/*`. This separates logic from styling and aligns with other refactored controls.
- **Shadow Variables Pattern (Rule 12):** Protect the design system boundaries by utilizing the strict LHS/RHS Variable Flow. We will map Tier 1 LHS `--ax-private-slider-*` (reassigned in variants and states) to Tier 2 RHS `--ax-slider-*` (consumed in style definitions) to support robust user custom overrides.
- **Reusing Core React Subcomponents:** Refactor the React `Slider` component to import and reuse `Label`, `Hint`, and `Error` from the local React package, guaranteeing absolute styling consistency across the entire form control suite.
- **Dynamic Track Fill and Tooltip Translation:** Calculate percentage boundaries in React and update the style offsets directly on the progress fill, thumb, and floating tooltip. This ensures perfect synchronization between the visual layers and the underlying logical native input.

## Risks / Trade-offs

- **Risk:** Existing consumers of the React Slider might have custom CSS overrides targeting the local stylesheet.
- **Mitigation:** Retain standard class names (`.ax-slider`, `.ax-slider__track`, etc.) and supply rich, public CSS custom properties (`--ax-slider-*`) to facilitate stable, robust visual overrides.
