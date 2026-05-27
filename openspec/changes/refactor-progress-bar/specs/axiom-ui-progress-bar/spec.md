## ADDED Requirements

### Requirement: 7-File SMACSS Architecture
The Progress Bar component SHALL implement the strict SMACSS 7-file component architecture to separate tokens, structure, layouts, transitions, logical states, and variants.

#### Scenario: Architecture Validation
- **WHEN** the CSS package structure is reviewed
- **THEN** exactly 7 standard stylesheet files (`index.css`, `progress-bar.tokens.css`, `progress-bar.base.css`, `progress-bar.layout.css`, `progress-bar.interactions.css`, `progress-bar.states.css`, `progress-bar.variants.css`) MUST be present inside the component directory.

### Requirement: Full CSS Tokenization
All progress bar dimensions, colors, and layout variables SHALL be fully tokenized using the public/private shadow variable pattern (Rule 12 LHS/RHS Variable Flow) to prevent developer override collisions.

#### Scenario: Private Token Isolation
- **WHEN** consumer styling overrides the component's internal properties
- **THEN** only public `--ax-progress-bar-*` variables MUST be exposed as the custom API interface.

### Requirement: Accents & Sizing Standards
The Progress Bar component SHALL support standard sizing configurations (`sm`, `md`, `lg`) and semantic accent mappings (`primary`, `secondary`, `success`, `warning`, `info`, `danger`) to conform to Axiom-UI v3 visual guidelines.

#### Scenario: Semantic Rendering
- **WHEN** an accent variant like `success` or `danger` is applied
- **THEN** the track fill, icons, and text components MUST dynamically reflect the designated accent color.

### Requirement: Auto-Success Visual Transition
The Progress Bar component SHALL support an automatic success state transition. When the value reaches 100% and auto-success is enabled, the component's active accent, label, value, and icon SHALL seamlessly shift to the success state.

#### Scenario: Completion Transition
- **WHEN** the progress value reaches maximum (100%) and `autoSuccess` is enabled
- **THEN** the active fill color MUST transition to success green and a success checkmark icon MUST automatically appear in the icon slot.

### Requirement: Indeterminate Activity State
When the indeterminate state is active, the Progress Bar component SHALL hide numeric progress text and render an infinite kinetic sliding animation to indicate background activity.

#### Scenario: Kinetic Animation Loop
- **WHEN** the `indeterminate` boolean property is enabled
- **THEN** the progress fill MUST render as a sliding capsule looping from left to right with a smooth ease-in-out movement, and standard numeric percentage values MUST be hidden.
