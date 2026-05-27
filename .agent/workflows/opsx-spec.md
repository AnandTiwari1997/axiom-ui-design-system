---
description: Generate a new component specification (axiom-ui-[component].md) adhering strictly to standard structure and behavioral rules
---

Generate a new, standardized Axiom-UI component specification file inside `openspec/specs/`.

This workflow ensures we map out the HTML anatomy, prop contract, and interactive behaviors of a component before writing any design or implementation code.

---

**Input**: The argument after `/opsx-spec` is the component name (e.g., `slider`, `switch`, `button`).

**Steps**

1. **Clarify component if not specified**
   - If no component name is provided, ask the user:
     > "Which component specification would you like to generate? (e.g., `slider`, `switch`, `tooltip`)"
   - Do NOT proceed without a clear target component name.

2. **Ingest context & extract design details**
   - Scan the codebase to see if any legacy CSS or React implementation for the component exists.
   - Extract properties, layout rules, and spacing requirements to inform the spec details.

3. **Draft the Specification File**
   - Create `openspec/specs/axiom-ui-[component].md` using the exact 4-section blueprint defined in the **axiom-ui-spec** skill:
     - **Overview**: Purpose and accessibility goals.
     - **Anatomy**: Indented BEM element structure using the `.ax-[component]` flat selector pattern.
     - **Properties (Prop Contract)**: Markdown table showing types, defaults, and descriptions of supported props.
     - **Visual & Behavioral Standards**: Descriptive guidelines of visual behavior across interactive/validation states, containing zero code leaks (no CSS custom properties, no class names, and no implementation details).

4. **Validate output**
   - Confirm that the file is created at the exact path `openspec/specs/axiom-ui-[component].md`.
   - Ensure the visual standards contain zero references to internal variables or specific CSS selectors.

**Output**

Summarize the specification generation:
- Location of the new spec file: `[axiom-ui-[component].md](file:///Users/anandtiwari/Documents/GitHub/information-utility-design-system/openspec/specs/axiom-ui-[component].md)`
- A brief overview of the visual standards defined.
- Highlight that the specification is fully decoupled and ready to drive implementation using global Axiom-UI architectural foundations.
