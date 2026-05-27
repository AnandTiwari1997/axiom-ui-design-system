## ADDED Requirements

### Requirement: 7-File Architectural Partitioning
The Select component implementation MUST be partitioned into 7 distinct files (`base`, `tokens`, `layout`, `variants`, `states`, `interactions`, `index`) to ensure modularity and maintainability.

#### Scenario: File Integrity
- **WHEN** the Select component is refactored
- **THEN** it SHALL be organized into the 7-file structure
- **AND** the `index.css` SHALL implement the Rule 280 import cascade.

### Requirement: Flat Selector Compliance
All CSS selectors MUST be flat (level 0 or level 1). No nesting using the `&` operator is permitted to ensure compatibility with strict linting rules.

#### Scenario: Selector Validation
- **WHEN** the CSS is analyzed by stylelint
- **THEN** it SHALL pass without any "nesting" or "depth" errors.

### Requirement: Tiered Shadow Variable Injection
The component MUST support external theme overrides via Tier 2 shadow variables (`--select-*`) while keeping Tier 1 logic (`--ax-private-select-*`) encapsulated.

#### Scenario: Theme Override
- **WHEN** a user sets `--select-bg: red` on a wrapper element
- **THEN** the Select component SHALL render with a red background
- **AND** it SHALL NOT require the use of `!important`.
