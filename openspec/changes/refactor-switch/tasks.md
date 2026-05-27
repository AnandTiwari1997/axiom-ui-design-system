## 1. Setup and Tokenization

- [x] 1.1 Verify core component CSS directory (`packages/css-core/src/components/switch`)
- [x] 1.2 Implement private/public shadow variables in `switch.tokens.css` (`--ax-private-switch-*`)
- [x] 1.3 Update token definitions to support fluid sizing via `clamp()` and tier-based color tokens

## 2. Core Structure & Reset (CSS Core)

- [x] 2.1 Align `switch.base.css` to manage layout, typography, and flex alignments on `.ax-switch`
- [x] 2.2 Hide native input safely under `.ax-switch__input` for focus capture and checked state mapping
- [x] 2.3 Establish structural coordinate anchor under `.ax-switch__container`
- [x] 2.4 Align track capsule (`.ax-switch__track`) and sliding circular thumb (`.ax-switch__thumb`)
- [x] 2.5 Style text layout content (`.ax-switch__content`, `.ax-switch__label`, `.ax-switch__hint`, `.ax-switch__error`)

## 3. Layout, Variants and Accents

- [x] 3.1 Implement `switch.layout.css` for structural size constraints
- [x] 3.2 Implement size variants in `switch.variants.css` (`sm`, `md`, `lg`)
- [x] 3.3 Implement style variants in `switch.variants.css` (`default`, `outline`)
- [x] 3.4 Implement semantic accents (`primary`, `secondary`, `success`, `warning`, `danger`, `info`)

## 4. Interactions and States

- [x] 4.1 Implement kinetic hover, active press physics (horizontal scale stretch/squash), and thumb gliding in `switch.interactions.css`
- [x] 4.2 Implement concentric dual-layered focus-visible outer ring under `switch.states.css`
- [x] 4.3 Configure error validation states and disabled suppression under `switch.states.css`

## 5. React Integration and Showcase

- [x] 5.1 Refactor `packages/react/src/components/Switch/Switch.tsx` to align exactly with new class names, attributes, and roles
- [x] 5.2 Refactor or link `packages/react/src/components/Switch/Switch.css` to import/consume the core SMACSS rules
- [x] 5.3 Implement comprehensive Switch showcase combinations (sizes, variants, states, errors) in the Showcase Application
- [x] 5.4 Validate WCAG 2.1 AA accessibility (using keyboard focus, screen readers) and run stylelint/prettier formatting
