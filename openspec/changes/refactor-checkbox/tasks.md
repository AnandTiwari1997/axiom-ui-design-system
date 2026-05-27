## 1. Setup and Tokenization

- [x] 1.1 Verify component directory structure (`packages/css-core/src/components/checkbox`)
- [x] 1.2 Implement `checkbox.tokens.css` with `--ax-private-checkbox-*` shadow variables
- [x] 1.3 Update token definitions to support fluid sizing via `clamp()`

## 2. Core Structure & Reset

- [x] 2.1 Implement `checkbox.base.css` with `.ax-checkbox` root
- [x] 2.2 Add visually hidden input styles for `.ax-checkbox__input`
- [x] 2.3 Implement custom icon container (`.ax-checkbox__icon`) and checkmark shape
- [x] 2.4 Add label typography and layout `.ax-checkbox__label`

## 3. Layout and Variants

- [x] 3.1 Implement `checkbox.layout.css` for structural positioning
- [x] 3.2 Implement `checkbox.variants.css` size variants (`--size-sm`, `--size-md`, `--size-lg`)
- [x] 3.3 Implement `checkbox.variants.css` accent variants (e.g. `--accent-primary`) and outline/ghost styles

## 4. Interactions and States

- [x] 4.1 Implement `checkbox.interactions.css` (hover/active state logic)
- [x] 4.2 Implement `checkbox.states.css` (focus-visible rings, disabled opacity)
- [x] 4.3 Add error state styling (`.ax-checkbox--error`) to override borders and colors

## 5. Integration and Polish

- [x] 5.1 Implement `index.css` importing the 6 other CSS files in correct cascade order
- [x] 5.2 Validate cross-browser behavior and run stylelint/prettier to ensure no errors
