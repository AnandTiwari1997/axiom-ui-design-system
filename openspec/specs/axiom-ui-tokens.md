# Axiom-UI OpenSpec: Tokens & Logic

This document defines the token hierarchy and the **Tiered Shadow Variable Pattern** used to manage state and overrides.

## ⚡ THE MOST IMPORTANT RULE: DEPENDENCY DIRECTION

The design system follows a strict **One-Way Flow**. NEVER reverse this direction.

```mermaid
graph TD
    P[Primitive: Raw Values] --> S[Semantic: Design Intent]
    S --> T[Theme Overrides: Context]
    T --> CT[Component Tokens: Local Abstraction]
    CT --> CS[Component Styles: Final Implementation]
```

### 🚫 FORBIDDEN DEPENDENCIES & TERMINAL OFFENSES
- **❌ Primitive** MUST NOT reference Semantic.
- **❌ Semantic** MUST NOT reference Components.
- **❌ Themes** MUST NOT reference Components.
- **❌ Components** MUST NOT reference Primitives directly (Always bridge via Semantic).
- **❌ HALLUCINATION**: Using a token that does not exist in the tokens directory is a terminal offense. Always verify the source of truth.

---

## 💎 TOKEN CLASSIFICATION RULE

Key Principle: A token layer should answer **ONE** specific kind of question.

1. **Primitive Tokens**: "What is the raw value?" (e.g., Blue-500, 16px)
2. **Semantic Tokens**: "What is the design meaning?" (e.g., Background-Primary)
3. **Theme Tokens**: "How does this meaning change in this context?" (e.g., Dark Mode)
4. **Component Tokens**: "How does this specific component look?" (e.g., Button-Padding-X)

### 🎖️ THE GOLDEN CLASSIFICATION FLOW
1. Is this a raw design value? → **Primitive**
2. Does this represent a reusable design meaning? → **Semantic**
3. Does this change between themes/brands/modes? → **Theme Override**
4. Is this only meaningful inside one component? → **Component Token**

---

## 🟠 PRIMITIVE TOKENS (src/css-core/tokens/primitive/)

**Purpose**: Store RAW design decisions (Absolute Values).
**Rule**: If the token answers "What is the actual value?", it belongs here.

### 📜 PRIMITIVE RULES
- **❌ DO NOT** represent UI meaning, intent, or components.
- **❌ DO NOT** mention themes, states, or usage.
- **✅ MUST** be design-agnostic.

### 🏷️ PRIMITIVE NAMING CONVENTION
`--primitive + category + scale`

- **Examples**: `--primitive-color-blue-500`, `--primitive-space-4`, `--primitive-radius-2`.
- **Invalid**: `--success-color` (Semantic), `--button-padding` (Component), `--dark-background` (Theme).

### 🛡️ PRIMITIVE STABILITY RULE
Primitive tokens change **VERY rarely**. Only update when:
- Redesigning visual identity.
- Changing entire scale systems (e.g., moving from 4px to 8px grid).
- Rebuilding the typography system.

---

## 🔵 SEMANTIC TOKENS (src/css-core/tokens/semantic/)

**Purpose**: Map raw values to **DESIGN INTENT** (Meaning, Role, UX Intent).
**Rule**: If the token answers "What is this USED FOR?", it belongs here.

### 📜 SEMANTIC RULES
- **✅ MUST** reference Primitive tokens (e.g., `--color-primary: var(--primitive-color-blue-500);`).
- **✅ MUST** use `components.css` for any token that is shared across multiple components (e.g., standard control heights, common radii).
- **✅ MUST** use the `--comp-` prefix for shared component semantic tokens (e.g., `--comp-height-md`).
- **❌ DO NOT** contain raw hex/px values (breaks abstraction).
- **❌ DO NOT** mention specific components (e.g., `--button-bg`), variants, or themes directly.

### 🏷️ SEMANTIC EXAMPLES
- **GOOD (Intent)**: `--color-primary`, `--color-danger`, `--surface-background`, `--text-muted`, `--border-subtle`, `--space-content-gap`.
- **GOOD (Shared Component)**: `--comp-height-md`, `--comp-radius`, `--comp-border-width`.
- **BAD (Implementation)**: `--modal-bg` (Component), `--button-height` (Component), `--dark-surface` (Theme).

### 🛡️ SEMANTIC STABILITY RULE
Semantic tokens are **VERY stable**. They usually survive:
- Redesigns and rebrands.
- Framework changes.
- Component rewrites.

---

## 🎨 THEME TOKENS (src/css-core/tokens/themes/)

**Purpose**: Override semantic tokens for different contexts (Dark Mode, Brand Themes, Accessibility).
**Rule**: If the token answers "How does this semantic meaning change in another context?", it belongs here.

### 📜 THEME RULES
- **✅ MUST** override existing Semantic tokens only (Redefinition).
- **✅ MUST** allow components to inherit changes automatically via CSS variables.
- **❌ DO NOT** introduce new semantic meanings or custom naming APIs.
- **❌ DO NOT** style components directly within a theme file (e.g., `[data-theme="dark"] .btn { ... }`).
- **❌ DO NOT** introduce raw primitive values or component tokens.

### 🏷️ THEME ARCHITECTURE
- **GOOD (Decoupled)**: Redefining `--surface-background` inside a `[data-theme="dark"]` selector.
- **BAD (Coupled)**: `.btn { background: black; }` inside a theme file.

### 🛡️ THEME STABILITY RULE
Themes MUST be interchangeable without touching component code. This decoupling is the core requirement of the Theme layer.

---

## 📦 COMPONENT TOKENS (Within [name].tokens.css)

**Purpose**: Provide LOCAL customization and internal abstractions for a specific component.
**Rule**: If the token answers "Is this only meaningful INSIDE this component?", it belongs here.

### 📜 TIERED SHADOW VARIABLE PATTERN (MANDATORY)
Every component must implement a strict 2-tier variable architecture to enable both internal logic and external overrides.

1.  **Tier 1 (--ax-private-[comp]-*) [Internal Modifiable]**:
    - Represents the internal "writable" state.
    - Initialized in `tokens.css` from system/semantic tokens.
    - Modified by `variants.css`, `states.css`, or `interaction.css`.
2.  **Tier 2 (--ax-[comp]-*) [Internal Read-Only]**:
    - The "Logic Gate" that style files actually consume.
    - Wired to a **Public Shadow Variable** (e.g., `--btn-bg`) for external overrides.
    - **Syntax**: `--ax-btn-bg: var(--btn-bg, var(--ax-private-btn-bg));`

### 🎨 THE SHADOW VARIABLE PATTERN SYNTAX
Avoid specificity conflicts and enable global overrides by using **Tiered Shadow Variables**:

- **Internal Token**: Must use the `ax-` prefix (e.g., `--ax-btn-bg`).
- **Shadow Override**: Must be exactly the internal name **minus the `ax-` prefix** (e.g., `--btn-bg`).
- **Default Fallback**: Must be a Semantic or Theme token (e.g., `--color-primary`).

**Correct Syntax**:
```css
--ax-[comp]-[prop]: var(--[comp]-[prop], var(--semantic-token));
```

**Example**:
```css
--ax-btn-bg: var(--btn-bg, var(--color-primary));
```

### 🧩 The Semantic Input Enhancement (Recommended)
To avoid repeating the `var(--shadow, fallback)` logic in every variant, use an internal **Semantic Input** variable.

**Pattern**:
1. **In `[name].tokens.css`**: Define a private input variable starting with `--ax-private-[comp]-`.
   ```css
   .ax-btn {
     --ax-private-btn-bg: var(--ax-btn-accent); /* Default input */
     --ax-btn-bg: var(--btn-bg, var(--ax-private-btn-bg)); /* Global Logic */
   }
   ```
2. **In `[name].variants.css`**: Only override the private input.
   ```css
   .ax-btn--variant-outline {
     --ax-private-btn-bg: transparent; /* Clean & DRY */
   }
   ```
