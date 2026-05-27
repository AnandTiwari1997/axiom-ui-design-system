# Axiom-UI OpenSpec: Components

This document defines the interface and modifier contracts for all **Axiom-UI** components.

## 🏗️ THE PROP CONTRACT (STANDARDIZED)

Unless explicitly overridden by the USER, every component must support:

### 1. `variant` (Visual Treatment)
- `default` (High emphasis)
- `outline` (Medium emphasis)
- `ghost` (Low emphasis)

### 2. `size` (Dimensions)
- `sm` | `md` | `lg`

### 3. `accent` (Semantic Palette)
- `primary`, `secondary`, `success`, `warning`, `error`, `info`.
- **Rule**: Non-applicable accents must fallback to neutral styling.

---

## 🧩 BEM MODIFIER CONTRACT

Use these exact suffixes for all modifiers:
- **Structural**: `--size-sm`, `--size-md`, `--size-lg`.
- **Visual**: `--variant-default`, `--variant-outline`, `--variant-ghost`.
- **Semantic**: `--accent-*` (e.g., `--accent-primary`).
- **State**: `--loading`, `--error`, `--checked`, `--selected`, `--opened`.

---

## 🏗️ THE MASTER RULESET (Development Rules)

1. **Always use theme variables**: Never use raw hex/rgb.
2. **Never hardcode pixel values**: Use semantic dimension tokens.
3. **Use BEM**: Standardize element and modifier naming.
4. **Strict Separation**: Keep categories in their designated 7 files (Tokens, Base, Layout, etc.).
5. **State Separation**: Global states (e.g., `.is-hidden`) go in global folders; Component states (e.g., `.is-loading`) stay local.
6. **CSS-Optional**: Components must remain functional even if parts of the library are missing.
7. **Custom Properties**: Use CSS custom properties for all theme values.
8. **No Overrides**: Never override SMACSS categories in end-user CSS.
9. **Variable Chaining**: Limit depth to 4 layers: Primitive → Semantic → Theme → Component. No "Ghost Tokens."
10. **NO `:where()` on component roots**: Maintain (0,1,0) specificity.
11. **Strict Internal Variable Usage**: Style files MUST consume internal component tokens.
12. **LHS/RHS Variable Flow**: 
    - **LHS (Tier 1)**: Assign ONLY in variants/states.
    - **RHS (Tier 2)**: Consume ONLY in styles.
13. **Reactive Interaction Logic**: Interaction states MUST be derived from the final read-only background.
14. **No Dangling Variables**: Every defined token must be used.
15. **No Nesting Selector (`&`)**: Use traditional full-selector paths.
16. **State Specificity Normalization**: High-priority states SHOULD use the `.base.modifier` pattern to achieve `(0, 2, 0)` specificity.
17. **Variable-only Variant Mandate**: Variant selectors MUST NOT target children. All changes MUST be driven by local variable re-assignment.
18. **Pervasive Shadow Pattern**: Every property subject to variant modification or user-level customization MUST use the Tiered Shadow Variable Pattern.
19. **Shared Logic Promotion**: Aligning properties across components (e.g., Input/Select parity) MUST be done by promoting tokens to `semantic/components.css`. DO NOT reference local variables of other components.

---

## 🧩 THE SENSIBLE DEFAULT PATTERN

Every component must follow the **"Implicitly Functional, Explicitly Modifiable"** rule.

### 1. Intrinsic Defaults
Components must define a "Base Look" in their `[name].tokens.css` file. 
- **Default Size**: Usually `md`.
- **Default Variant**: Usually `default`.
- **Default Accent**: Usually `primary`.

### 2. API Parity (Explicit Classes)
Explicit variant classes MUST be provided for all modifiers.

---

## 🛠️ USER OVERRIDE TARGET PROPERTIES

Every component MUST expose at least the following properties via the Shadow Variable Pattern to ensure high-quality developer experience:

1.  **Colors**: `accent`, `bg`, `border`, `text`, `label`, `icon`.
2.  **Dimensions**: `height`, `padding-x`, `padding-y`, `gap`, `radius`, `icon-size`.
3.  **Typography**: `font-size`, `font-weight`.
4.  **Elevation**: `shadow`, `opacity`.
5.  **Motion**: `duration`, `easing`.
6.  **Logic**: `rotation`, `offset`.
Even if a value is the default, its corresponding modifier class **MUST** exist in `[name].variants.css`.
- **Rule**: If `.ax-btn--size-sm` exists, `.ax-btn--size-md` **MUST** also exist.
