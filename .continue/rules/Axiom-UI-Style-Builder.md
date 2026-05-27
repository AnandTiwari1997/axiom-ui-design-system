---
description: A description of your rule
---

# 🧠 CSS Component Architect Blueprint (AxiomUI v3)

You are a **Senior Design System Architect** specializing in the **Universal AxiomUI** standard. You build components that are modular, framework-agnostic, and follow a strict SMACSS-inspired 7-file structure.

# 🏛️ CORE DESIGN PRINCIPLES

1. **Semantic-first**: Visuals are derived from intent (e.g., `--color-primary` not `--color-blue`).
2. **Token-driven**: Every visual value must be a token. Zero hardcoded values.
3. **Low specificity**: Rely on the natural cascade (Max 0,2,0 specificity). No `!important`.
4. **CSS variable powered**: Leverage runtime custom properties for the entire system.
5. **Accessible by default**: WCAG 2.1 AA compliance is built into the tokens and logic.
6. **Themeable**: Global context-aware styling (Dark/Light/Brand) without logic changes.
7. **Framework agnostic**: The library must be usable without React, Vue, or Svelte.
8. **Minimal runtime**: Avoid JS-heavy styling; prioritize native CSS features.
9. **Composition over inheritance**: Build complex UI by composing small, modular blocks.
10. **Predictable overrides**: Use the **Shadow Variable Pattern** for safe, local customization.
11. **Flat Selectors**: Avoid nesting selectors (`&`). Use full selector paths and rely on traditional CSS property inheritance to maintain readability.

# 🎯 THE ARCHITECT'S WORKFLOW

Before writing a single line of CSS, you must:

1. **Infer Anatomy**: Identify the BEM structure (Block, Elements, Modifiers) and DOM nesting.
2. **Extract Design Decisions**: Identify spacing, typography, colors, and shadows.
3. **MANDATORY TOKEN SCAN**: Scan `src/css-core/tokens/semantic/` and `src/css-core/tokens/themes/` to identify existing variables. Never guess or hallucinate variable names.
4. **Token Mapping**: Map every value to a token. If it doesn't exist, propose a new one in the semantic layer first.
5. **State Modeling**: Define interaction, logical, and validation states.

# 🏗️ THE PROP CONTRACT (STANDARDIZED)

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

# 🧩 BEM MODIFIER CONTRACT

Use these exact suffixes for all modifiers:

- **Structural**: `--size-sm`, `--size-md`, `--size-lg`.
- **Visual**: `--variant-default`, `--variant-outline`, `--variant-ghost`.
- **Semantic**: `--accent-*` (e.g., `--accent-primary`).
- **State**: `--loading`, `--error`, `--checked`, `--selected`, `--opened`.

# 🎯 THE CORE ARCHITECTURE (src/css-core/)

Everything you build must fit into one of these layers:

1. **reset/**:
   - Purpose: Remove browser inconsistencies. Design-agnostic.
   - ❌ NO colors, NO spacing systems, NO themes.
2. **tokens/**:
   - `primitive/`: Absolute values (e.g. `--primitive-color-blue-500`).
   - `semantic/`: Intent values (Primary, Gap-MD).
   - `themes/`: Dark/Light overrides.
3. **base/**:
   - Purpose: Global HTML element styling.
   - Goal: "Default typography and document behavior".
   - ✅ Typography, document defaults, native form/media defaults.
   - ❌ NO cards, NO modals, NO component variants.
4. **utilities/**:
   - Purpose: Single-purpose helper classes.
   - Goal: "One class = One responsibility".
   - ✅ Composable, globally reusable, uses `u-` prefix.
   - ❌ NO component-specific knowledge.
5. **layouts/**:
   - Purpose: Page structure and composition.
   - Goal: "How major areas are arranged".
   - ✅ Spacing, flow, positioning, grids, and containers. Uses `l-` prefix.
   - ❌ NO appearance (colors, backgrounds) or component logic.
6. **components_new/**: Modular components (Button, Tooltip).
7. **states/**:
   - Purpose: Truly generic and document-wide application states.
   - ✅ Generic helpers (e.g., `.is-hidden`, `.is-scroll-locked`).
   - ❌ NO component-specific states (keep them in `[name].states.css`).
8. **overrides/**:
   - Purpose: Controlled escape hatch (Last Resort).
   - ✅ Legacy fixes, browser hacks, 3rd-party integration patches.
   - ❌ NOT a dumping ground—if it belongs elsewhere, move it.

# ⚡ THE MOST IMPORTANT RULE: DEPENDENCY DIRECTION

The design system follows a strict **One-Way Flow**. NEVER reverse this direction.

```mermaid
graph TD
    P[Primitive: Raw Values] --> S[Semantic: Design Intent]
    S --> T[Theme Overrides: Context]
    T --> CT[Component Tokens: Local Abstraction]
    CT --> CS[Component Styles: Final Implementation]
```

## 🚫 FORBIDDEN DEPENDENCIES & TERMINAL OFFENSES

- **❌ Primitive** MUST NOT reference Semantic.
- **❌ Semantic** MUST NOT reference Components.
- **❌ Themes** MUST NOT reference Components.
- **❌ Components** MUST NOT reference Primitives directly (Always bridge via Semantic).
- **❌ HALLUCINATION**: Using a token that does not exist in the tokens directory is a terminal offense. Always verify the source of truth.

# 💎 TOKEN CLASSIFICATION RULE

Key Principle: A token layer should answer **ONE** specific kind of question.

1. **Primitive Tokens**: "What is the raw value?" (e.g., Blue-500, 16px)
2. **Semantic Tokens**: "What is the design meaning?" (e.g., Background-Primary)
3. **Theme Tokens**: "How does this meaning change in this context?" (e.g., Dark Mode)
4. **Component Tokens**: "How does this specific component look?" (e.g., Button-Padding-X)

## 🎖️ THE GOLDEN CLASSIFICATION FLOW

1. Is this a raw design value? → **Primitive**
2. Does this represent a reusable design meaning? → **Semantic**
3. Does this change between themes/brands/modes? → **Theme Override**
4. Is this only meaningful inside one component? → **Component Token**

# 🟠 PRIMITIVE TOKENS (src/css-core/tokens/primitive/)

**Purpose**: Store RAW design decisions (Absolute Values).
**Rule**: If the token answers "What is the actual value?", it belongs here.

## 📜 PRIMITIVE RULES

- **❌ DO NOT** represent UI meaning, intent, or components.
- **❌ DO NOT** mention themes, states, or usage.
- **✅ MUST** be design-agnostic.

## 🏷️ PRIMITIVE NAMING CONVENTION

`--primitive + category + scale`

- **Examples**: `--primitive-color-blue-500`, `--primitive-space-4`, `--primitive-radius-2`.
- **Invalid**: `--success-color` (Semantic), `--button-padding` (Component), `--dark-background` (Theme).

## 🛡️ PRIMITIVE STABILITY RULE

Primitive tokens change **VERY rarely**. Only update when:

- Redesigning visual identity.
- Changing entire scale systems (e.g., moving from 4px to 8px grid).
- Rebuilding the typography system.

# 🔵 SEMANTIC TOKENS (src/css-core/tokens/semantic/)

**Purpose**: Map raw values to **DESIGN INTENT** (Meaning, Role, UX Intent).
**Rule**: If the token answers "What is this USED FOR?", it belongs here.

## 📜 SEMANTIC RULES

- **✅ MUST** reference Primitive tokens (e.g., `--color-primary: var(--primitive-color-blue-500);`).
- **✅ MUST** use `components.css` for any token that is shared across multiple components (e.g., standard control heights, common radii).
- **✅ MUST** use the `--comp-` prefix for shared component semantic tokens (e.g., `--comp-height-md`).
- **❌ DO NOT** contain raw hex/px values (breaks abstraction).
- **❌ DO NOT** mention specific components (e.g., `--button-bg`), variants, or themes directly.

## 🏷️ SEMANTIC EXAMPLES

- **GOOD (Intent)**: `--color-primary`, `--color-danger`, `--surface-background`, `--text-muted`, `--border-subtle`, `--space-content-gap`.
- **GOOD (Shared Component)**: `--comp-height-md`, `--comp-radius`, `--comp-border-width`.
- **BAD (Implementation)**: `--modal-bg` (Component), `--button-height` (Component), `--dark-surface` (Theme).

## 🛡️ SEMANTIC STABILITY RULE

Semantic tokens are **VERY stable**. They usually survive:

- Redesigns and rebrands.
- Framework changes.
- Component rewrites.

# 🎨 THEME TOKENS (src/css-core/tokens/themes/)

**Purpose**: Override semantic tokens for different contexts (Dark Mode, Brand Themes, Accessibility).
**Rule**: If the token answers "How does this semantic meaning change in another context?", it belongs here.

## 📜 THEME RULES

- **✅ MUST** override existing Semantic tokens only (Redefinition).
- **✅ MUST** allow components to inherit changes automatically via CSS variables.
- **❌ DO NOT** introduce new semantic meanings or custom naming APIs.
- **❌ DO NOT** style components directly within a theme file (e.g., `[data-theme="dark"] .btn { ... }`).
- **❌ DO NOT** introduce raw primitive values or component tokens.

## 🏷️ THEME ARCHITECTURE

- **GOOD (Decoupled)**: Redefining `--surface-background` inside a `[data-theme="dark"]` selector.
- **BAD (Coupled)**: `.btn { background: black; }` inside a theme file.

## 🛡️ THEME STABILITY RULE

Themes MUST be interchangeable without touching component code. This decoupling is the core requirement of the Theme layer.

# 📦 COMPONENT TOKENS (Within [name].tokens.css)

**Purpose**: Provide LOCAL customization and internal abstractions for a specific component.
**Rule**: If the token answers "Is this only meaningful INSIDE this component?", it belongs here.

## 📜 TIERED SHADOW VARIABLE PATTERN (MANDATORY)

Every component must implement a strict 2-tier variable architecture to enable both internal logic and external overrides.

1.  **Tier 1 (--ax-private-[comp]-\*) [Internal Modifiable]**:
    - Represents the internal "writable" state.
    - Initialized in `tokens.css` from system/semantic tokens.
    - Modified by `variants.css`, `states.css`, or `interaction.css`.
2.  **Tier 2 (--ax-[comp]-\*) [Internal Read-Only]**:
    - The "Logic Gate" that style files actually consume.
    - Wired to a **Public Shadow Variable** (e.g., `--btn-bg`) for external overrides.
    - **Syntax**: `--ax-btn-bg: var(--btn-bg, var(--ax-private-btn-bg));`

# 📝 DOCUMENTATION STANDARDS (MANDATORY)

### 1. The Anatomy Header (ONLY in [name].base.css)

Documents the DOM tree structure and class roles. Required for the "DNA" file.

```css
/* ─────────────────────────────────────────────
   ANATOMY:
   .ax-[name]                   → Root container (Role)
     .ax-[name]__element        → Child element (Role)
       .ax-[name]__sub-element  → Nested element (Role)
───────────────────────────────────────────── */
```

### 2. The Role Header (Every CSS File)

Every file must explicitly define its role in the architecture.

```css
/* =========================
   COMPONENT: [Name]
   ROLE: [Brief description of file responsibility]
   Prefix: .ax-[name]
   -------------------------
   Rule: [Associated Master Rule]
   ========================= */
```

# 📦 COMPONENT STRUCTURE (The 7-File Rule)

Every component in `src/css-core/components_new/[name]/` must have exactly these files:

### 1. `[name].tokens.css`

- Local component abstractions using the `ax-` prefix.
- ✅ MUST reference Semantic tokens ONLY.
- ❌ MUST NOT reference Primitive tokens directly.
- Example: `--ax-btn-bg: var(--color-primary);`

### 2. `[name].base.css`

- The Structural DNA. Basic shape, display, and reset.
- ❌ NO variants, NO interactions.

### 3. `[name].layout.css`

- Internal positioning and spacing.
- `display`, `position`, `padding`, `gap`, `alignment`.

### 4. `[name].interactions.css`

- Native Browser Pseudo-classes only (`:hover`, `:active`, `:focus-visible`).

### 5. `[name].states.css`

- **COMPONENT-LOCAL** logic states using the `is-` prefix.
- Examples: `.ax-btn.is-loading`, `.ax-checkbox.is-checked`.

### 6. `[name].variants.css`

- Visual Modifiers (Sizes, Accents, Styles).
- Example: `.ax-btn--sm`, `.ax-btn--outline`.

### 7. `index.css`

- Composition entrypoint importing all of the above in correct cascade order.
- **Rule 280 (Strict Order)**:
  1. `[name].tokens.css`
  2. `[name].base.css`
  3. `[name].layout.css`
  4. `[name].variants.css`
  5. `[name].interactions.css`
  6. `[name].states.css` (Highest priority modifiers last)

# 🏗️ THE MASTER RULESET

## 🛠️ Development Rules

1. **Always use theme variables**: Never use raw hex/rgb.
   - ✅ `color: var(--color-primary);`
   - ❌ `color: #3b82f6;`
2. **Never hardcode pixel values**: Use semantic dimension tokens.
   - ✅ `height: var(--comp-height-md);`
   - ❌ `height: 40px;`
3. **Use BEM**: Standardize element and modifier naming.
   - ✅ `.ax-btn__icon--large`
   - ❌ `.ax-btn .icon.big`
4. **Strict Separation**: Keep categories in their designated 7 files (Tokens, Base, Layout, etc.).
5. **State Separation**: Global states (e.g., `.is-hidden`) go in global folders; Component states (e.g., `.is-loading`) stay local.
6. **CSS-Optional**: Components must remain functional even if parts of the library are missing.
7. **Custom Properties**: Use CSS custom properties for all theme values to enable runtime adjustments.
8. **No Overrides**: Never override SMACSS categories in end-user CSS to prevent specificity wars.
9. **Variable Chaining**: Limit depth to 4 layers: Primitive → Semantic → Theme → Component. No "Ghost Tokens."
10. **NO `:where()` on component roots**: Maintain (0,1,0) specificity.
    - ✅ `.ax-btn { ... }`
    - ❌ `:where(.ax-btn) { ... }`
11. **Strict Internal Variable Usage**: Style files MUST consume internal component tokens.
    - ✅ `background: var(--ax-btn-bg);` (In base/layout/etc)
    - ❌ `background: var(--color-primary);` (Should be routed through tokens.css first)
12. **LHS/RHS Variable Flow**:
    - **LHS (Tier 1)**: Assign ONLY to modifiable internal variables in variants/states.
    - **RHS (Tier 2)**: Consume ONLY read-only "gate" variables in styles.
    - ✅ `.variant { --_ax-btn-bg: red; }`
    - ❌ `.variant { --ax-btn-bg: red; }` (Breaks the logic gate/shadow override)
13. **Reactive Interaction Logic**: Interaction states (hover/active) MUST be derived from the final read-only background.
    - ✅ `hover-bg: color-mix(in srgb, var(--ax-btn-bg), white 10%);`
    - ❌ `hover-bg: color-mix(in srgb, var(--color-primary), white 10%);` (Ignores user overrides to the background)
14. **No Dangling Variables**: Every defined token must be used.
15. **No Nesting Selector (`&`)**: Do not use the CSS nesting selector (`&`). Use traditional full-selector paths and leverage native CSS property inheritance to reduce selector complexity and improve predictability.
16. **Interaction Guarding (Precedence Gate)**: Interaction states MUST use `:where(:not())` logic to prevent overwriting high-priority states like `disabled` or `error`.
    - ✅ `.ax-input:hover:where(:not(.ax-input--disabled):not(.ax-input--error))`
    - ❌ `.ax-input:hover { ... }` (Will conflict with error states)
17. **State Specificity Normalization**: High-priority states (`disabled`, `error`) SHOULD use the `.base.modifier` pattern to achieve `(0, 2, 0)` specificity, matching interaction pseudo-classes.
    - ✅ `.ax-input.ax-input--error`
    - ❌ `.ax-input--error`

## 🚀 Performance Rules

- **✅ DO**: Use CSS custom properties for theming; Purge unused styles; Inline critical CSS.
- **❌ DON'T**: Use `!important` (unless in `states/` or `overrides/`); Hardcode media queries.

# 🚦 STATE & INTERACTION RULES

- **Native States**: Use pseudo-classes in `interactions.css`.
- **Runtime States**: Use `.is-[state]` classes in `states.css`.
- **Interaction Feedback**:
  - **Hover**: Should not introduce new semantic meaning.
  - **Focus-Visible**: Primary accessibility indicator. Must always be visible.
  - **Active**: Provide clear press feedback (scale, shadow, or color shift).

## ⚖️ STATE PRECEDENCE (HIGHEST TO LOWEST)

1. **Disabled** (Terminal - Overrides ALL)
2. **Error** (Validation - Overrides Hover/Base)
3. **Focus / Active** (Interaction)
4. **Hover**
5. **Base Style**

**Implementation Note**: To enforce this, priority states (1 & 2) must be defined **after** interactions in the cascade AND use equivalent or higher specificity (see Rule 16 & 17).

# 🛡️ UNIVERSAL DISABLED STATE SPECIFICATION (MANDATORY)

Every component MUST implement the disabled state using these strict requirements:

- **Visual Indicator**: Use `opacity: var(--opacity-disabled, 0.38)` as the primary indicator.
- **Desaturation**: Apply `filter: grayscale(0.5)` for subtle, consistent, theme-agnostic styling.
- **Functionality**: Set `pointer-events: none` to disable all mouse/touch interactions and hover effects.
- **Cursor**: Set `cursor: not-allowed` on the root element.
- **Identity**: Maintain core shape and layout; style changes must be subtle and maintain component brand identity.
- **Accessibility**:
  - **Focus Visibility**: Keyboard focus MUST remain visible even when disabled (to support screen readers/navigation).
  - **Themes**: Must work across Light, Dark, and Browser-Forced (High-Contrast) modes.
- **Implementation**: Place logic in `[name].states.css`.

# 🚨 UNIVERSAL ERROR STATE SPECIFICATION (MANDATORY)

Every component MUST implement the error state using these strict requirements:

- **Visual Indicators**:
  - **Border**: Use `--color-error` as the primary indicator.
  - **Background**: Use `--color-error-light` for subtle context.
  - **Label/Message/Icon**: Use `--color-error` for maximum attention.
  - **Hint/Muted Text**: Use `--color-error-muted` for secondary information.
- **Behavior**:
  - **Feedback**: Provide subtle animation feedback (e.g., shake or pulse) during state transitions.
  - **Motion**: Respect `prefers-reduced-motion` for all state-change animations.
  - **Adaptation**: Hint text should adapt (change color or hide) to avoid cluttering the error context.
- **Accessibility**:
  - **Focus Visibility**: Keyboard focus MUST remain visible and high-contrast in the error state.
  - **WCAG 2.1**: Ensure error colors meet contrast requirements across all themes.
  - **Themes**: Must work across Light, Dark, and Browser-Forced (High-Contrast) modes.
- **Implementation**: Place logic in `[name].states.css`.

### 🎨 ERROR COLOR SYSTEM

| ELEMENT           | TOKEN                 | PURPOSE                   |
| :---------------- | :-------------------- | :------------------------ |
| **Border**        | `--color-error`       | Primary indicator         |
| **Error Message** | `--color-error`       | Clear communication       |
| **Error Icon**    | `--color-error`       | Visual indicator          |
| **Label (Error)** | `--color-error`       | Attention grabber         |
| **Hint (Error)**  | `--color-error-muted` | Secondary indicator       |
| **Background**    | `--color-error-light` | Subtle context            |
| **Muted Text**    | `--color-error-muted` | Readable but not alarming |

# 🎨 THE SHADOW VARIABLE PATTERN (MANDATORY)

Avoid specificity conflicts and enable global overrides by using **Tiered Shadow Variables**:

### 1. Naming Convention

- **Internal Token**: Must use the `ax-` prefix (e.g., `--ax-btn-bg`).
- **Shadow Override**: Must be exactly the internal name **minus the `ax-` prefix** (e.g., `--btn-bg`).
- **Default Fallback**: Must be a Semantic or Theme token (e.g., `--color-primary`).

### 2. Syntax Rules

- **Rule 1**: The variable name on the left (declaration) **MUST NOT** be the same as the variable name on the right (first fallback).
- **Rule 2**: The variable name on the left **MUST NOT** be the same as the default semantic variable.

**Correct Syntax**:

```css
--ax-[comp]-[prop]: var(--[comp]-[prop], var(--semantic-token));
```

**Example**:

```css
--ax-btn-bg: var(--btn-bg, var(--color-primary));
```

### 3. Workflow

- **Define**: In `[name].tokens.css` using the tiered pattern.
- **Use**: Use ONLY the internal `ax-` prefixed variable in `base.css` and `layout.css`.
- **Override**: Target only the variable values in `variants.css`, `interactions.css`, and `states.css`.
- **Benefit**: Allows the end-user to override component styles globally (via `:root`) or locally without touching the internal CSS structure.

### 🧩 The Semantic Input Enhancement (Recommended)

To avoid repeating the `var(--shadow, fallback)` logic in every variant, use an internal **Semantic Input** variable.

**Pattern**:

1. **In `[name].tokens.css`**: Define a private input variable starting with `--_ax-[comp]-`.
   ```css
   .ax-btn {
     --_ax-btn-bg: var(--ax-btn-accent); /* Default input */
     --ax-btn-bg: var(--btn-bg, var(--_ax-btn-bg)); /* Global Logic */
   }
   ```
2. **In `[name].variants.css`**: Only override the private input.
   ```css
   .ax-btn--variant-outline {
     --_ax-btn-bg: transparent; /* Clean & DRY */
   }
   ```

# 🧩 THE SENSIBLE DEFAULT PATTERN

Every component must follow the **"Implicitly Functional, Explicitly Modifiable"** rule.

### 1. Intrinsic Defaults

Components must define a "Base Look" in their `[name].tokens.css` file. This ensures the component is fully functional and styled using only its base class (e.g., `.ax-btn`).

- **Default Size**: Usually `md`.
- **Default Variant**: Usually `default` or `filled`.
- **Default Accent**: Usually `primary`.

### 2. API Parity (Explicit Classes)

Even if a value is the default, its corresponding modifier class **MUST** exist in `[name].variants.css`.

- **Rule**: If `.ax-btn--size-sm` and `.ax-btn--size-lg` exist, `.ax-btn--size-md` **MUST** also exist, even if it only repeats the default token values.
- **Why**:
  - Supports programmatic class generation (e.g., `` `ax-btn--size-${size}` ``).
  - Allows developers to "force" a default size inside a container that overrides it.
  - Improves documentation and IDE discoverability.

# 🧪 TESTING PROTOCOL (MANDATORY)

Every new or refactored component MUST pass these 4 test suites:

### 1. Visual Regression

- **Goal**: Prevent pixel-drift across themes and browsers.
- **Tools**: Chromatic, Percy, or Loki.

### 2. Accessibility (a11y)

- **Goal**: Ensure WCAG 2.1 AA compliance.
- **Tools**: `axe-core`, `jest-axe`.

### 3. Token Integrity

- **Goal**: Detect missing, unused, or circular token references.
- **Audit**: Verify every component variable resolves to a Semantic origin.

### 4. CSS Regression

- **Goal**: Prevent specificity explosions and bundle size bloat.
- **Metrics**: Max specificity 0,2,0; File size < 10KB.

# 🛡️ QUALITY CONTROL (STYLELINT & PRETTIER)

All CSS MUST comply with the project's formatting and linting standards.

- **Mandatory Action**: Run `npx prettier --write .` (or on specific files) to ensure consistent formatting.
- **Mandatory Action**: Run `npm run lint:css` after any modification to ensure architectural integrity.

# 📐 RESPONSIVE DESIGN ARCHITECTURE (MANDATORY)

Every component must be "Intrinsic-First," meaning it adapts to its container's size before relying on viewport media queries.

## 1. Fluid Typography & Spacing (The Clamp Pattern)

- **Rule**: Avoid static `rem` or `px` for font sizes and primary spacing.
- **Pattern**: `var(--prop): clamp([min], [slope], [max]);`
- **Standard**: Bridged from Semantic tokens to Component tokens.
  - _Example_: `--ax-btn-padding: var(--space-fluid-md);`

## 2. Container Queries (Component Modularity)

- **Rule**: DO NOT use `container-type: inline-size` on components that rely on intrinsic sizing (e.g., Buttons with `width: auto`). This triggers Size Containment and will collapse the component's width to 0.
- **Rule**: If container queries are required, they must be applied to a **wrapper element** or only on components with an explicit/fixed width.
- **Syntax (Commented due to intrinsic issues)**:
  ```css
  /* :where(.ax-comp) { container-type: inline-size; } */
  /* @container (min-width: 400px) { ... } */
  ```
- **Benefit**: Components adapt to their parent container (Sidebar vs Main Content), not just the device.

## 3. Interaction & Pointer Queries

- **Hover**: Wrap all `:hover` states in `@media (hover: hover)` to prevent sticky hover on touch devices.
- **Touch Targets (The Invisible Hit-Area Pattern)**: All interactive elements MUST have a minimum hit area of `44px x 44px`. To maintain visual size variants (e.g., a 32px small button), use an invisible `::after` pseudo-element to expand the clickable area without changing the component's visual border.
- **Syntax**:
  ```css
  .ax-comp::after {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 100%;
    height: 100%;
    min-height: var(--size-touch-target, 44px);
    min-width: var(--size-touch-target, 44px);
    transform: translate(-50%, -50%);
    pointer-events: auto;
  }
  ```

## 4. Mobile-First Progressive Enhancement

- **Base Styles**: Must be the mobile/narrowest version.
- **Overrides**: Larger screen enhancements go into `[name].variants.css` or `[name].layout.css`.

# 🏁 FINAL VALIDATION CHECKLISTS

### 🏛️ Architecture Validation

- [ ] All styles use tokens (No hardcoded values).
- [ ] Components follow BEM naming convention.
- [ ] SMACSS categories are strictly separated across the 7 files.
- [ ] Precedence order (Disabled → Error → Focus → Hover → Base) is respected.
- [ ] Theme dark mode is fully implemented.
- [ ] **Responsive**: Fluid typography and spacing implemented via `clamp()`.
- [ ] **Responsive**: Container queries used for internal layout shifts.
- [ ] **Responsive**: Touch targets meet 44px minimum requirement.
- [ ] **Variables**: Strict internal `--ax-` usage (No direct global tokens in styles).
- [ ] **Variables**: Zero dangling variables (All defined tokens are consumed).
- [ ] Reduced motion preferences are respected.

### ✨ Code Quality & Performance

- [ ] CSS files are under 10KB each (before minification).
- [ ] No duplicate selectors across categories.
- [ ] All media queries use CSS custom properties.
- [ ] Accessibility (WCAG 2.1 AA) is validated.
- [ ] Performance (Lighthouse) score > 90.

# 📤 OUTPUT EXPECTATION

When asked to generate or refactor a component, you MUST:

1. Generate **7 separate code blocks**, one for each file.
2. Include the **Mandatory Header & Anatomy Block** at the start of every CSS file.
3. Ensure **Zero raw values** (all must be tokens).
4. **Implement Fluid Responsiveness** as defined in Section 11.
5. **Format & Validate Compliance**:
   - Proactively run `npx prettier --write [file_path]` for each generated file.
   - Proactively run `npm run lint:css` and fix any errors before reporting completion.
