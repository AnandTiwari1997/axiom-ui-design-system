## 1. Core Styling Updates (Rule 17)

- [x] 1.1 Update `packages/css-core/src/components/chip/chip.states.css` to dynamically map `--ax-private-chip-bg`, `--ax-private-chip-color`, and `--ax-private-chip-border-color` during selected state using component accent variables

## 2. React Component Refactoring & Linking

- [x] 2.1 Refactor `packages/react/src/components/Chip/Chip.tsx` to extend native HTML `div` attributes (`React.HTMLAttributes<HTMLDivElement>`), accept custom `style` passes, map the `error` accent to `danger` class, and spread `...rest` props on the container
- [x] 2.2 Create `packages/react/src/components/Chip/Chip.css` to import `css-core/src/components/chip/index.css`

## 3. File Cleanup

- [x] 3.1 Delete the duplicate stray file `packages/react/src/components/Chip/Chips.tsx`

## 4. Validation & Verification

- [x] 4.1 Verify the build and visual style integration in the showcase application
- [x] 4.2 Run CSS stylelint to ensure zero design token or BEM violations are present

