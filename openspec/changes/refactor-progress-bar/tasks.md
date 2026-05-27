## 1. Setup and Tokenization

- [x] 1.1 Verify progress-bar core component CSS directory (`packages/css-core/src/components/progress-bar`)
- [x] 1.2 Align `progress-bar.tokens.css` to define the complete component token vocabulary under the shadow variable pattern (`--ax-private-progress-bar-*` Tier 1 LHS and `--ax-progress-bar-*` Tier 2 RHS)
- [x] 1.3 Update token definitions to support fluid sizing and semantic accent mapping

## 2. Core Structure & Reset (CSS Core)

- [x] 2.1 Refactor `progress-bar.base.css` to manage layout, typography, track sizing, and fill alignments by consuming RHS variables only
- [x] 2.2 Align track background (`.ax-progress-bar__track`) and progress fill (`.ax-progress-bar__fill`) structures
- [x] 2.3 Style typography content (`.ax-progress-bar__header`, `.ax-progress-bar__label`, `.ax-progress-bar__value`, `.ax-progress-bar__footer`, `.ax-progress-bar__hint`, `.ax-progress-bar__error`)
- [x] 2.4 Align `progress-bar.layout.css` to structure spacing, gap adjustments, and flex attributes without overlapping properties

## 3. Layout, Variants and Accents

- [x] 3.1 Implement size variants in `progress-bar.variants.css` (`sm`, `md`, `lg`) by reassigning LHS variables only
- [x] 3.2 Implement style variants in `progress-bar.variants.css` (`default`, `outline`, `ghost`) by reassigning LHS variables only
- [x] 3.3 Implement semantic accents in `progress-bar.variants.css` (`primary`, `secondary`, `success`, `warning`, `info`, `danger`) by reassigning LHS variables only

## 4. Interactions and States

- [x] 4.1 Implement hover transitions on the track in `progress-bar.interactions.css`
- [x] 4.2 Align logical BEM states (`.ax-progress-bar--disabled`, `.ax-progress-bar--indeterminate`, `.ax-progress-bar--error`) in `progress-bar.states.css` by reassigning LHS variables only
- [x] 4.3 Configure smooth sliding ease-in-out looping animation for indeterminate state inside `progress-bar.states.css`
- [x] 4.4 Remove any legacy state/interaction properties from core files (such as `.is-disabled` or brightness filters)
- [x] 4.5 Ensure all state and modifier selectors strictly respect the Max Specificity Rule, maintaining a maximum specificity ceiling of (0, 2, 0) and prohibiting any use of !important

## 5. React Integration and Verification

- [x] 5.1 Activate the progress bar stylesheet import inside global `packages/css-core/src/index.css`
- [x] 5.2 Delete the duplicate, redundant legacy `packages/react/src/components/ProgressBar/ProgressBar.css` file
- [x] 5.3 Refactor the React `ProgressBar.tsx` wrapper to align exactly with core styling classes and test configurations
- [x] 5.4 Verify the Progress Bar rendering combinations in both light and dark modes in the showcase application and run formatting checks
