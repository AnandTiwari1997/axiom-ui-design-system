## ADDED Requirements

### Requirement: Spinner 7-File Structure
The Spinner component MUST be composed of exactly 7 files as defined in `axiom-ui-architecture.md`.

#### Scenario: File Verification
- **WHEN** the Spinner component directory is audited
- **THEN** it SHALL contain `tokens.css`, `base.css`, `layout.css`, `interactions.css`, `states.css`, `variants.css`, and `index.css`
- **AND** all other legacy or non-standard files SHALL be removed or refactored into this structure

### Requirement: Rule 280 Composition
The Spinner `index.css` MUST import the sub-files in the exact order specified by Rule 280.

#### Scenario: Cascade Order
- **WHEN** `index.css` is processed
- **THEN** `tokens.css` SHALL be imported first
- **AND** `states.css` SHALL be imported last to ensure highest specificity for state overrides
