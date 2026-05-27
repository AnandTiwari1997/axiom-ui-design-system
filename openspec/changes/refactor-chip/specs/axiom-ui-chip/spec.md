## ADDED Requirements

### Requirement: Accent-Aware Selection
The Chip component SHALL dynamically derive its visual styling (background, border, text color) from the active semantic accent color during selection, adhering to the Variable-only Variant Mandate (Rule 17) to prevent selector composition.

#### Scenario: Secondary selection
- **WHEN** the parent element has the accent class `.ax-chip--accent-secondary` and is selected (`.ax-chip--selected`)
- **THEN** it SHALL resolve its background, border, and text colors dynamically to the secondary container theme tokens using custom properties.

### Requirement: React Component Interface Extensibility
The Chip component SHALL extend native HTML `div` attributes to support global attribute passing, standard event handlers, and direct inline style customization.

#### Scenario: Spreading custom attributes
- **WHEN** a React consumer passes a native attribute like `id="custom-chip"` or `style={{ "--chip-radius": "4px" }}` to the Chip
- **THEN** the component SHALL spread the native attributes onto the root container element.
