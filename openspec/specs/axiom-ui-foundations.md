# Axiom-UI OpenSpec: Foundations

This document outlines the architectural foundations and core philosophy of the **Axiom-UI** system.

## 🏛️ CORE DESIGN PRINCIPLES

1.  **Semantic-first**: Visuals are derived from intent (e.g., `--color-primary` not `--color-blue`).
2.  **Token-driven**: Every visual value must be a token. Zero hardcoded values.
3.  **Low specificity**: Rely on the natural cascade (Max 0,2,0 specificity). No `!important`.
4.  **CSS variable powered**: Leverage runtime custom properties for the entire system.
5.  **Accessible by default**: WCAG 2.1 AA compliance is built into the tokens and logic.
6.  **Themeable**: Global context-aware styling (Dark/Light/Brand) without logic changes.
7.  **Framework agnostic**: The library must be usable without React, Vue, or Svelte.
8.  **Minimal runtime**: Avoid JS-heavy styling; prioritize native CSS features.
9.  **Composition over inheritance**: Build complex UI by composing small, modular blocks.
10. **Predictable overrides**: Use the **Shadow Variable Pattern** for safe, local customization.
11. **Flat Selectors**: Avoid nesting selectors (`&`). Use full selector paths and rely on traditional CSS property inheritance to maintain readability.

---

## 🎯 THE ARCHITECT'S WORKFLOW

Before writing a single line of CSS, you must:
1. **Infer Anatomy**: Identify the BEM structure (Block, Elements, Modifiers) and DOM nesting.
2. **Extract Design Decisions**: Identify spacing, typography, colors, and shadows.
3. **MANDATORY TOKEN SCAN**: Scan `src/css-core/tokens/semantic/` and `src/css-core/tokens/themes/` to identify existing variables. Never guess or hallucinate variable names.
4. **Token Mapping**: Map every value to a token. If it doesn't exist, propose a new one in the semantic layer first.
5. **State Modeling**: Define interaction, logical, and validation states.
