## ADDED Requirements

### Requirement: Variable-only Variant Cascade
The Avatar component SHALL implement all of its variants, size modifiers, semantic accents, and status badges purely through CSS custom property re-assignments at the parent `.ax-avatar` selector level, conforming to the Variable-only Variant Mandate (Rule 17) to prevent selector composition.

#### Scenario: Accent modification overrides
- **WHEN** the parent element is given the accent class `.ax-avatar--accent-secondary`
- **THEN** it SHALL override `--ax-private-avatar-bg` and `--ax-private-avatar-color` without using sub-selectors or class composition.

#### Scenario: Visual variant outline override
- **WHEN** the parent element is given the variant class `.ax-avatar--variant-outline`
- **THEN** it SHALL override `--ax-private-avatar-bg` to transparent and `--ax-private-avatar-border-color` to `--ax-avatar-color` using variables only.

### Requirement: SMACSS Modularization
The Avatar styles SHALL be separated into 7 modularized SMACSS files within the css-core package: tokens, base, layout, interactions, states, variants, and index.

#### Scenario: Linking core styles in React
- **WHEN** the React package's local `Avatar.css` imports styles
- **THEN** it SHALL exclusively `@import` the core modularized `index.css` from the `css-core` package, resulting in 100% stylelint compliance and zero monolithic code duplication.
