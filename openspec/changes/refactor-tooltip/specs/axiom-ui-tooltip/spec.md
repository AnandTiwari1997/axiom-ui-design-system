## ADDED Requirements

### Requirement: 7-File Architecture
The Tooltip component SHALL implement the strict SMACSS 7-file architecture.

#### Scenario: Architecture Validation
- **WHEN** the component structure is reviewed
- **THEN** exactly 7 standard SMACSS files MUST be present in the core directory

### Requirement: Full CSS Tokenization
All visual properties of the Tooltip component SHALL be tokenized using the private/public shadow variable pattern.

#### Scenario: Variable Customization
- **WHEN** overriding visual parameters from external consumer styling
- **THEN** only public `--ax-tooltip-*` variables MUST be exposed as the custom interface

### Requirement: Trigger-Target Interaction
The Tooltip SHALL become visible upon hover or focus of the trigger element, with pointer events on the tooltip itself being suppressed.

#### Scenario: Hover Trigger Check
- **WHEN** the trigger element receives hover or keyboard focus
- **THEN** the tooltip MUST transition smoothly to the visible state

#### Scenario: Pointer Events Suppression
- **WHEN** the tooltip is visible and the cursor enters the tooltip bounds
- **THEN** pointer-events MUST be completely ignored, allowing clicks to pass through

### Requirement: Directional Placement and Positioning
The Tooltip SHALL support top, bottom, left, and right placement options and dynamically render absolute alignments relative to the trigger.

#### Scenario: Placement Orientation
- **WHEN** a position parameter is set to top, bottom, left, or right
- **THEN** the tooltip MUST align itself absolutely and orient its pointer arrow toward the trigger element accordingly

### Requirement: Scale and Accent Visual Standards
The Tooltip SHALL support responsive size configurations (`sm | md | lg`) and semantic accent variations (`primary | success | warning | danger | info`) with appropriate high-contrast visual standards.

#### Scenario: Accent and Size Verification
- **WHEN** custom size or accent colors are configured
- **THEN** the tooltip MUST adjust its padding, font-size, arrow size, and background/color themes respectively
