## ADDED Requirements

### Requirement: Root Layout Safety
The Spinner component MUST NOT use `container-type: inline-size` on its root element to prevent layout collapse in unconstrained parent containers.

#### Scenario: Spinner in Flexbox
- **WHEN** a Spinner is placed inside an `inline-flex` parent without a defined width
- **THEN** it SHALL maintain its intrinsic dimensions derived from its size variant
- **AND** it SHALL NOT collapse to 0px due to a missing container context

### Requirement: Standardized Touch Target
The Spinner component, when interactive (e.g., if used as a loading indicator on a button), MUST ensure a minimum 44px touch target.

#### Scenario: Small Spinner on Button
- **WHEN** a small Spinner (`.ax-spinner--size-sm`) is used
- **THEN** it SHALL use the `::after` pseudo-element pattern to expand its hit area to 44px if it is the primary interaction point
