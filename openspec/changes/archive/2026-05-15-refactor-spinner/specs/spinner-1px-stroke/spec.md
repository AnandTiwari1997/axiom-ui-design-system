## ADDED Requirements

### Requirement: 1px Stroke Mandate
The Spinner visual elements (Track and Arc) MUST utilize a fixed 1px stroke width to maintain visual parity with the Axiom-UI Icon system.

#### Scenario: Stroke Uniformity
- **WHEN** the Spinner is rendered in `sm`, `md`, or `lg` sizes
- **THEN** the `stroke-width` of the `.ax-spinner__circle` and `.ax-spinner__arc` SHALL be exactly `1px`
- **AND** it SHALL NOT scale proportionally with the radius by default.
