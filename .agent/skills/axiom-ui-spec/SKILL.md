---
name: axiom-ui-spec
description: Generate a standardized Axiom-UI component specification (axiom-ui-[component].md) following the strict 4-section descriptive blueprint.
license: MIT
compatibility: Requires standard Axiom-UI specifications framework.
metadata:
  author: Axiom-UI Architect
  version: "1.0"
---

This skill guides the creation of a standardized, compliant **Axiom-UI Component Specification** inside `openspec/specs/axiom-ui-[component].md`.

Before starting any design or implementation of a new component, we must have a decent understanding of the component—specifically, its HTML anatomy, prop contracts, and behavioral states—fully decoupled from the CSS-core code implementation.

---

## ⚡ THE BLUEPRINT RULES (MANDATORY)

Every component-specific OpenSpec file MUST adhere to these exact constraints:

### 1. Exactly 4 Sections
The markdown document must contain exactly these 4 sections (no more, no less):
* **Overview**: A brief high-level description of what the component does, its visual purpose, and general accessibility goals.
* **Anatomy**: A clean, indented markdown list or tree defining the strict DOM skeleton and flat BEM classes (e.g., `Root (.ax-component)`, `Input (.ax-component__input)`, `Box`, etc.).
* **Properties (Prop Contract)**: A standard markdown table outlining the component's API properties (`variant`, `size`, `accent`, label/hint/error text fields, and state boolean properties) with their Type, Default value, and a descriptive explanation.
* **Visual & Behavioral Standards**: Descriptive guidelines of how the component reacts visually across all interactive, logical, and terminal validation states (Hover, Active, Focus, Selected/Checked, Error, Disabled).

### 2. Descriptive Behavior, Not Implementation Leaks
* **Behavior-only Explanations**: Describe *what* visually happens (e.g., *"The background and border SHALL switch to the selected accent color,"* or *"The checkmark icon SHALL scale and become fully opaque"*).
* **NO CSS implementation leaks**: Do NOT include CSS selector names (e.g., `:has()`), internal shadow variables (e.g., `--ax-private-component-*`), or media queries in the Visual & Behavioral Standards section.
* **Architecture is Global**: Do NOT include global architectural constraints (like SMACSS file organization, Rule 280 compilation cascade, 100% flat selectors) inside the component-specific spec. These are driven globally by [axiom-ui-architecture.md](file:///Users/anandtiwari/Documents/GitHub/information-utility-design-system/openspec/specs/axiom-ui-architecture.md) and [axiom-ui-foundations.md](file:///Users/anandtiwari/Documents/GitHub/information-utility-design-system/openspec/specs/axiom-ui-foundations.md).

---

## 🛠️ STEPS TO GENERATE A SPEC

1. **Identify Target Component**
   - Identify or ask the user for the name of the component to specify (e.g., `button`, `slider`, `switch`, `tooltip`).
   - Derive the kebab-case filename: `openspec/specs/axiom-ui-[component].md`.

2. **Infer Anatomy and Prop Contract**
   - Scan any existing legacy/React implementation in the codebase for anatomy patterns.
   - Design a highly visual, flat BEM anatomy tree using the prefix `.ax-[component]`.

3. **Establish standard Prop Contracts**
   - Standardize properties to support `variant` (`default | outline | ghost`), `size` (`sm | md | lg`), and semantic `accent` (`primary | secondary | success | warning | danger | info`), alongside label, hint, and error fields.

4. **Write the Markdown Specification File**
   - Use the `write_to_file` tool to create `openspec/specs/axiom-ui-[component].md`.
   - Adhere strictly to the 4-section layout.
   - Keep the behavioral descriptions clean, professional, and entirely free of technical code references.
