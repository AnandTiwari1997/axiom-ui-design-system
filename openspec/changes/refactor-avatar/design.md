## Context

The current Avatar component in the React package relies on a monolithic stylesheet that contains duplicate styles, hardcoded visual state properties (like active transitions, outline offsets, and custom opacity filters), and does not leverage the core CSS system modularly. Additionally, multiple stylelint errors are present due to non-standard BEM class names and custom property declarations that lack proper tiered Logic Gates.

## Goals / Non-Goals

**Goals:**
- Migrate Avatar component styling to a clean, 7-file SMACSS architecture inside `packages/css-core/src/components/avatar/`.
- Fully enforce **Rule 17 (Variable-only Variant Mandate)** for size, accent, visual variant, and presence status indicators, driving all changes through parent-level CSS custom properties.
- Link the React component's local stylesheet (`Avatar.css`) directly to the modularized core via `@import`, removing duplicate code and resolving all stylelint violations.
- Support all semantic accents (`primary`, `secondary`, `success`, `warning`, `danger`, `info`) and statuses (`online`, `busy`, `away`, `offline`).

**Non-Goals:**
- Modifying the public React prop contract or introducing new Javascript APIs for Avatar.
- Refactoring adjacent layout components (like avatars list or groups) outside of the core Avatar BEM classes.

## Decisions

### 1. SMACSS Modular Architecture for CSS Core
Separate the style rules into 7 specialized files inside `packages/css-core/src/components/avatar/`:
1. `avatar.tokens.css`: Establishes the Tiered Shadow Variable Pattern (Tier 1 `--ax-private-avatar-*` and Tier 2 `--ax-avatar-*` read-only logic gates).
2. `avatar.base.css`: Standard anatomical base styling for `.ax-avatar`, `.ax-avatar__image`, and `.ax-avatar__initials`.
3. `avatar.layout.css`: Sizing modifiers (`sm`, `md`, `lg`) and positioning math for absolute badge placement.
4. `avatar.interactions.css`: Hover, active transitions, and motion reduction constraints.
5. `avatar.states.css`: Disabled styling.
6. `avatar.variants.css`: Accents and visual variant definitions (`default`, `outline`, `ghost`).
7. `index.css`: Consolidated entrypoint importing all of the above.

*Alternative Considered*: Keeping a single monolithic stylesheet. This was rejected because monolithic files violate the Axiom-UI v3 specification, lead to massive code duplication across React/HTML packages, and fail to leverage the central core token pipeline.

### 2. Variable-Driven Visual & Accent Variants (Rule 17)
Instead of writing selector compositions like `.ax-avatar--variant-outline.ax-avatar--accent-secondary` to manage background/borders, we map accents to a single set of logical tokens. The visual variants then consume these computed tokens dynamically:
- Accent selectors simply reassign `--ax-private-avatar-bg-accent` and `--ax-private-avatar-color-accent`.
- The `outline` variant overrides `--ax-private-avatar-bg` to `transparent` and `--ax-private-avatar-border-color` to `var(--ax-avatar-color)`.
- This ensures clean separation, flat selector specificity `(0, 1, 0)`, and zero combinatorial class explosion.

### 3. Masked Badge Border Customization
The presence badge `.ax-avatar__badge` needs a thick outer border matching the parent background to create a "cutout" look. We define:
- `--ax-private-avatar-badge-border: var(--border-thick) solid var(--ax-avatar-badge-border-color, var(--color-surface))`
- This is fully customizable via public logic gates.

## Risks / Trade-offs

- **[Risk]** Missing or broken status badge colors in dark mode.
  - *Mitigation*: Derive badge border colors from the dynamic local custom properties or utilize standard `var(--color-surface)` which naturally adapts under the central theme files.
