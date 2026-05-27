## Context

The React Progress Bar component needs to be fully refactored to align with the Axiom-UI v3 design system standards. This involves consolidating its styles under the core CSS package (`packages/css-core/src/components/progress-bar`), implementing a strict 7-file SMACSS component stylesheet architecture, and enforcing our design guidelines (such as the Rule 12 LHS/RHS shadow variable flow and flat BEM naming contracts). Finally, we will activate the progress bar stylesheet imports in the main compilation cascade and eliminate the redundant local stylesheet inside the React component package.

## Goals / Non-Goals

**Goals:**
* **7-File SMACSS Structure**: Maintain strict alignment across `index.css`, `progress-bar.tokens.css`, `progress-bar.base.css`, `progress-bar.layout.css`, `progress-bar.interactions.css`, `progress-bar.states.css`, and `progress-bar.variants.css`.
* **LHS/RHS Variable Flow (Rule 12)**: Full tokenization via the shadow variables pattern under the strict LHS/RHS Variable Flow Rule, mapping Tier 1 LHS `--ax-private-progress-bar-*` (reassigned inside states and size variants) to Tier 2 RHS `--ax-progress-bar-*` (consumed in style definitions) to support robust user overrides.
* **Remove Redundant Stylesheet**: Delete `/packages/react/src/components/ProgressBar/ProgressBar.css` to prevent duplicate style sources.
* **Integrate Compilation Cascade**: Activate the core `@import` statement for the progress-bar stylesheet inside the main `packages/css-core/src/index.css` file.
* **Logical BEM Selector Alignment**: Refactor the state modifiers in the core package (e.g., from `.is-disabled` to `.ax-progress-bar--disabled`, `.ax-progress-bar--indeterminate`, and `.ax-progress-bar--error`) to ensure consistency with the specification and flat BEM architecture.
* **Max Specificity Rule**: Enforce a strict ceiling of `(0, 2, 0)` specificity across all component states, variants, and interactions. Avoid deeply nested selectors and prohibit any use of `!important` to rely naturally on cascade priorities.
* **Indeterminate Animation**: Harmonize the sliding ease-in-out kinetic loop animation for indeterminate progress.

**Non-Goals:**
* Creating non-linear (e.g., circular, radial, or gauge) progress indicator components.
* Modifying the React `ProgressBarProps` interface or introducing breaking API changes for existing React consumers.

## Decisions

* **Consolidate Styles in css-core**: Migrate the exact BEM layout and theme values from the React stylesheet into `/packages/css-core/src/components/progress-bar/*` files. This separates logic from visual presentation and keeps all core component styles unified.
* **Enforce LHS/RHS Variable Flow**: Guard the design system boundary by assigning private component-level variables (`--ax-private-progress-bar-*`) mapped to standard token values, which can be dynamically re-evaluated in sizes and state variations, while honoring public `--ax-progress-bar-*` overrides.
* **Flat BEM State Modifiers**: Choose flat component modifiers (e.g., `.ax-progress-bar--error`) over nested or logical utility selectors (e.g., `.is-error`) in order to preserve low specificity, prevent rule leakage, and keep selectors flat.
* **Integrate via main index.css**: Uncomment/add the progress-bar `@import` inside the core CSS bundle entrypoint so that it is processed and served globally to showcases and consumer packages.

## Risks / Trade-offs

* **Risk**: Existing applications or custom overrides targeting the React-local stylesheet classes or files may break or fail to load style changes.
* **Mitigation**: Preserving exact BEM class names and structure (`.ax-progress-bar`, `.ax-progress-bar__track`, `.ax-progress-bar__fill`) and providing rich, standardized public CSS variables (`--ax-progress-bar-*`) to facilitate stable custom user overrides.
