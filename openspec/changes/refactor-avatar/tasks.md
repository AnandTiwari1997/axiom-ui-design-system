## 1. CSS Core Component Setup & Tokens

- [x] 1.1 Create the directory structure `packages/css-core/src/components/avatar/`
- [x] 1.2 Implement `avatar.tokens.css` with Tier 1 and Tier 2 tiered shadow custom properties for avatar size, initials font size, badge offset, backgrounds, borders, and animations
- [x] 1.3 Implement `index.css` to import all SMACSS modular stylesheets in sequence

## 2. Layout & Base Implementation

- [x] 2.1 Implement `avatar.base.css` covering anatomy rules for `.ax-avatar`, `.ax-avatar__image`, and fallback `.ax-avatar__initials`
- [x] 2.2 Implement `avatar.layout.css` to manage layout sizing modifiers (`sm`, `md`, `lg`) and the absolute positioning math for status badge offsets

## 3. States & Variants (Variable Cascade)

- [x] 3.1 Implement `avatar.interactions.css` containing cursor pointer states for `.ax-avatar--interactive`, hover filter logic, and active scale transitions
- [x] 3.2 Implement `avatar.states.css` establishing disabled state opacity and cursor suppression
- [x] 3.3 Implement `avatar.variants.css` containing accent rules for `primary`, `secondary`, `success`, `warning`, `danger`, `info` mapping to semantic container background tokens, alongside `outline` and `ghost` variants leveraging dynamic logical variables

## 4. React Package Updates

- [x] 4.1 Verify class names and semantic variable mapping within `packages/react/src/components/Avatar/Avatar.tsx` to ensure all active states match the flat BEM structure

## 5. Validation & Verification

- [x] 5.1 Run the build script in the showcase application to verify visual behavior of the refactored avatar
- [x] 5.2 Validate with CSS stylelint to ensure zero design token or BEM violations are present

