## Why

The current Slider component in React duplicates CSS styling locally within the package rather than fully leveraging the core design system's architecture (`packages/css-core`). Furthermore, the core CSS files in `packages/css-core/src/components/slider` lack several features required by the `axiom-ui-slider` specification, such as:
- Support for header typography elements (labels, values) and footer typography elements (hint, error).
- WAI-ARIA visual support such as focus halos, tooltip transition animations, and tactile scaling on active dragging.
- Smooth synchronization and formatting of logical values and states (error, disabled, loading).

Refactoring now ensures a clean, consistent implementation that perfectly aligns with the AxiomUI design system standards, removes CSS redundancy, and enforces bulletproof styling.

## What Changes

- **CSS Migration**: Migrate all valid component styles from React-specific `Slider.css` into `packages/css-core/src/components/slider/*` files, matching standard structure: `slider.tokens.css`, `slider.base.css`, `slider.layout.css`, `slider.interactions.css`, `slider.states.css`, `slider.variants.css`.
- **Remove Redundant Stylesheet**: Delete `packages/react/src/components/Slider/Slider.css` entirely to enforce a single source of styling truth in `packages/css-core`.
- **Align Core Classes**: Implement full anatomy classes in CSS core matching `axiom-ui-slider` (e.g. `.ax-slider__header`, `.ax-slider__label`, `.ax-slider__value`, `.ax-slider__tooltip`, `.ax-slider__footer`, `.ax-slider__hint`, `.ax-slider__error`).
- **Tactile Scaling & Focus States**: Add concentric focus ring/halo styling on the thumb when the native hidden input is focused, and active scale animations on thumb drag/press.
- **Tooltip Animations**: Ensure the tooltip fades in smoothly on hover or drag/press, and is positioned correctly above the thumb.
- **Terminal and Logic States**: Connect loading, disabled, and error classes (e.g., `.is-disabled`, `.is-error`, `.ax-slider--disabled`, `.ax-slider--error`) to transition background fill, text color, track opacity, and toggle behaviors.
- **Component Refinement**: Refactor React `Slider.tsx` to align class names, handle state cleanly, and fully reuse core components (`Label`, `Hint`, `Error`) from the React package.

## Capabilities

### New Capabilities

### Modified Capabilities
- `axiom-ui-slider`: Refactoring the component to follow the 7-file SMACSS architecture, enforcing complete tokenization, aligning React and CSS core APIs, and improving accessibility requirements.

## Impact

- **Affected Packages**:
  - `@axiom-ui/css-core`: Component files in `src/components/slider/*` will be expanded and modernized.
  - `@axiom-ui/react`: `Slider.tsx` will be refactored to align with core CSS classes and standard sub-components. `Slider.css` will be deleted.
- **APIs & Dependencies**: Component prop structure remains identical, ensuring zero breaking changes for downstream consumption.
