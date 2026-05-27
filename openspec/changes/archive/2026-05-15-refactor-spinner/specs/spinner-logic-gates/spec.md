## ADDED Requirements

### Requirement: Spinner Tiered Shadow Variables
The Spinner component MUST implement the Tiered Shadow Variable pattern in its `tokens.css` file to separate internal logic from external overrides.

#### Scenario: Default Variable Initialization
- **WHEN** the Spinner component is initialized
- **Then** the internal modifiable variable `--_ax-spinner-color` SHALL be assigned a semantic token value
- **AND** the internal read-only variable `--ax-spinner-color` SHALL wire a public shadow variable `--spinner-color` to the internal fallback

### Requirement: LHS/RHS Rule Enforcement
The Spinner component MUST strictly adhere to the LHS/RHS rule where Tier 1 variables are assigned in modifiers and Tier 2 variables are consumed in styles.

#### Scenario: Variant Override
- **WHEN** the `.ax-spinner--accent-success` variant is applied
- **THEN** it SHALL assign a new value to the Tier 1 modifiable variable `--_ax-spinner-color`
- **AND** the Tier 2 read-only variable `--ax-spinner-color` SHALL automatically reflect this change without direct reassignment
