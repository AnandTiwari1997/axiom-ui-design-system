## 1. Global Token Alignment

- [x] 1.1 Verify/Promote global spacing variables for label/hint gap in `semantic/components.css`.
- [x] 1.2 Update `axiom-ui-tokens.md` and `axiom-ui-select.md` specs to use `--ax-private-` naming convention.

## 2. Component Token Layer (`select.tokens.css`)

- [x] 2.1 Create `select.tokens.css` with 2-tier architecture (Private modifiable Tier 1 / Public shadow Tier 2).
- [x] 2.2 Implement Tiered Shadow Variable Pattern for: `bg`, `border`, `radius`, `shadow`, `font`, `accent`.

## 3. Structural Foundation (`select.base.css` & `select.layout.css`)

- [x] 3.1 Implement Root and Anatomy in `select.base.css` using 100% flat selectors.
- [x] 3.2 Consume ONLY Tier 2 Shadow variables for all property assignments.
- [x] 3.3 Implement vertical layout in `select.layout.css` using global gap tokens (Rule 19).

## 4. Visual Modifiers (`select.variants.css`)

- [x] 4.1 Implement `size` variants (`sm`, `md`, `lg`) in `select.variants.css` using variable-only re-assignments.
- [x] 4.2 Implement `variant` modifiers (`default`, `ghost`) using variable-only re-assignments.
- [x] 4.3 Implement `accent` modifiers using semantic color bridging.

## 5. Interactions & States (`select.interactions.css` & `select.states.css`)

- [x] 5.1 Implement Hover interaction with 5% color-mix (Input parity) in `select.interactions.css`.
- [x] 5.2 Explicitly remove any active/pressed click effects.
- [x] 5.3 Implement `is-opened`, `is-error`, and `is-disabled` states in `select.states.css`.

## 6. Assembly & Validation

- [x] 6.1 Create `index.css` with Rule 280 import cascade.
- [x] 6.2 Update React `Select.tsx` to match v3 architecture (classes, state prefixes).
- [x] 6.3 Verify visual parity and alignment in Design System Showcase.
