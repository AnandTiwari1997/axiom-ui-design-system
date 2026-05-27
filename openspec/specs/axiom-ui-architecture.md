# Axiom-UI OpenSpec: Architecture

This document defines the structural layers and file organization of the **Axiom-UI** system.

## 🎯 THE CORE ARCHITECTURE (src/css-core/)

Everything built must fit into one of these layers:

1.  **reset/**: Purpose: Remove browser inconsistencies. Design-agnostic. ❌ NO colors, NO spacing systems, NO themes.
2.  **tokens/**: `primitive/`, `semantic/`, `themes/`.
3.  **base/**: Purpose: Global HTML element styling. Goal: "Default typography and document behavior". ✅ Typography, document defaults, native form/media defaults. ❌ NO cards, NO modals, NO component variants.
4.  **utilities/**: Purpose: Single-purpose helper classes. Goal: "One class = One responsibility". ✅ Composable, globally reusable, uses `u-` prefix. ❌ NO component-specific knowledge.
5.  **layouts/**: Purpose: Page structure and composition. Goal: "How major areas are arranged". ✅ Spacing, flow, positioning, grids, and containers. Uses `l-` prefix. ❌ NO appearance (colors, backgrounds) or component logic.
6.  **components_new/**: Modular components (Button, Tooltip).
7.  **states/**: Purpose: Truly generic and document-wide application states. ✅ Generic helpers (e.g., `.is-hidden`, `.is-scroll-locked`). ❌ NO component-specific states (keep them in `[name].states.css`).
8.  **overrides/**: Purpose: Controlled escape hatch (Last Resort). ✅ Legacy fixes, browser hacks, 3rd-party integration patches. ❌ NOT a dumping ground—if it belongs elsewhere, move it.

---

## 📦 COMPONENT STRUCTURE (The 7-File Rule)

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

---

## 📝 DOCUMENTATION STANDARDS (MANDATORY)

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

---

## 🛡️ QUALITY CONTROL (STYLELINT & PRETTIER)
All CSS MUST comply with the project's formatting and linting standards. 
- **Mandatory Action**: Run `npx prettier --write .` (or on specific files) to ensure consistent formatting.
- **Mandatory Action**: Run `npm run lint:css` after any modification to ensure architectural integrity.
