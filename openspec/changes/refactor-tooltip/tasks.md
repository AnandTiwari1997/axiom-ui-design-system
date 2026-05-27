## 1. Setup and Tokenization

- [x] 1.1 Verify or create core component CSS directory (`packages/css-core/src/components/tooltip`)
- [x] 1.2 Implement private/public shadow variables in `tooltip.tokens.css` (`--ax-private-tooltip-*`)
- [x] 1.3 Update token definitions to support custom sizing and tier-based shadow/color tokens

## 2. Core Structure & Reset (CSS Core)

- [x] 2.1 Align `tooltip.base.css` to manage layout, typography, opacity, and positioning on `.ax-tooltip`
- [x] 2.2 Establish structural content bubble under `.ax-tooltip__content`
- [x] 2.3 Align directional pointer arrow (`.ax-tooltip__arrow`) and its rotated orientation anchors
- [x] 2.4 Enable `pointer-events: none` on the tooltip container to allow pointer event pass-through

## 3. Layout, Variants and Accents

- [x] 3.1 Implement `tooltip.layout.css` to manage directional positioning off-sets and translation alignments (top, bottom, left, right)
- [x] 3.2 Implement size variants in `tooltip.variants.css` (`sm`, `md`, `lg`) adjusting padding, max-width, font sizes, and arrow dimensions
- [x] 3.3 Implement semantic accents in `tooltip.variants.css` (`primary`, `success`, `warning`, `danger`, `info`) with contrasting text colors

## 4. Interactions and States

- [x] 4.1 Implement scale-up/fade-in transitions and positioning drifts for visibility triggers in `tooltip.interactions.css`
- [x] 4.2 Configure system-level reduced-motion media query overrides in `tooltip.interactions.css`
- [x] 4.3 Configure programmatic open overrides (`.ax-tooltip--opened`) in `tooltip.states.css`

## 5. React Integration and Showcase

- [x] 5.1 Refactor `packages/react/src/components/Tooltip/Tooltip.tsx` to align exactly with BEM class names, ARIA properties, and roles (`role="tooltip"`, `aria-describedby`)
- [x] 5.2 Refactor or link `packages/react/src/components/Tooltip/Tooltip.css` to import/consume the core SMACSS rules
- [x] 5.3 Implement comprehensive Tooltip showcase combinations (positions, sizes, accents, programmatic triggers) in the Showcase Application
- [x] 5.4 Validate WCAG 2.1 AA accessibility (using keyboard focus, screen readers) and run stylelint/prettier formatting
