## ADDED Requirements

### Requirement: 7-File Architecture
The Switch component SHALL implement the strict SMACSS 7-file architecture.

#### Scenario: Architecture Validation
- **WHEN** the component structure is reviewed
- **THEN** exactly 7 standard SMACSS files MUST be present in the core directory

### Requirement: Full CSS Tokenization
All visual properties of the Switch component SHALL be tokenized using the private/public shadow variable pattern.

#### Scenario: Variable Customization
- **WHEN** overriding visual parameters from external consumer styling
- **THEN** only public `--ax-switch-*` variables MUST be exposed as the custom interface

### Requirement: Tactile Kinetic Physics
The Switch thumb SHALL animate using responsive transition curves and express mechanical spring-loaded tactile expansion when pressed.

#### Scenario: Kinetic Action
- **WHEN** the user hovers or triggers mouse-down on the Switch container
- **THEN** the thumb MUST undergo kinetic stretch/squash visual transitions before sliding

### Requirement: Dual-Layered Focus Indication
The Switch SHALL render a dual-layered concentric focus ring combining an inner buffer zone and a soft outer accent halo upon receiving keyboard focus.

#### Scenario: Focus-Visible Check
- **WHEN** the user Tabs onto the Switch control
- **THEN** the concentric dual-layered focus ring MUST appear to indicate keyboard focus

### Requirement: Outline Theme Variant
The Switch component SHALL support an outline style variant that transitions to a transparent/clear track with accent border/thumb coloring when checked.

#### Scenario: Outline Verification
- **WHEN** the outline variant is checked
- **THEN** the track background MUST remain clear while the borders and thumb display active accent tones
