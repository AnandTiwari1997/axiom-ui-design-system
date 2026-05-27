# Axiom-UI OpenSpec: States & Interactions

This document defines how **Axiom-UI** components behave during user interaction and validation.

## 🚦 STATE & INTERACTION RULES

- **Native States**: Use pseudo-classes in `interactions.css`.
- **Runtime States**: Use `.is-[state]` classes in `states.css`.
- **Interaction Feedback**:
  - **Hover**: Should not introduce new semantic meaning.
  - **Focus-Visible**: Primary accessibility indicator. Must always be visible.
  - **Active**: Provide clear press feedback (scale, shadow, or color shift).

### ⚖️ STATE PRECEDENCE (HIGHEST TO LOWEST)
1. **Disabled** (Terminal - Overrides ALL)
2. **Error** (Validation - Overrides Hover/Base)
3. **Focus / Active** (Interaction)
4. **Hover**
5. **Base Style**

**Implementation Note**: To enforce this, priority states (1 & 2) must be defined **after** interactions in the cascade AND use equivalent or higher specificity (see Rule 16 & 17 in Components spec).

---

## 🛡️ UNIVERSAL DISABLED STATE SPECIFICATION (MANDATORY)

Every component MUST implement the disabled state using these strict requirements:

- **Visual Indicator**: Use `opacity: var(--opacity-disabled, 0.38)` as the primary indicator.
- **Desaturation**: Apply `filter: grayscale(0.5)` for subtle, consistent, theme-agnostic styling.
- **Functionality**: Set `pointer-events: none` to disable all mouse/touch interactions and hover effects.
- **Cursor**: Set `cursor: not-allowed` on the root element.
- **Identity**: Maintain core shape and layout.
- **Accessibility**: 
    - **Focus**: `:focus-within` will not fire while a component is disabled.
    - **Themes**: Must work across Light, Dark, and Browser-Forced (High-Contrast) modes.
- **Implementation**: Use the `.u-disabled` utility class alongside `.is-disabled`. Component-specific logic (like background shifts) goes in `[name].states.css`, but NEVER duplicate `opacity`, `cursor`, or `pointer-events`.

---

## 🏷️ UNIVERSAL LABEL & HINT SPECIFICATION (MANDATORY)

To prevent CSS duplication and maintain a unified typographical rhythm, all components MUST use the global utility classes for labels and hints.

### 1. Label (`.u-label`)
- **Usage**: Always use the `<Label>` React component or `.u-label` CSS class for field labels.
- **Styling**: Enforces bold weight, correct heading line-height, and gap.
- **Overrides**: Use Tiered Shadow Variables (e.g., `--label-color`) on the parent container instead of custom classes.

### 2. Hint (`.u-hint`)
- **Usage**: Always use the `<Hint>` React component or `.u-hint` CSS class for helper text.
- **Styling**: Enforces muted typography and spacing.
- **Overrides**: Use Tiered Shadow Variables (e.g., `--hint-color`) on the parent container.

---

## 🚨 UNIVERSAL ERROR STATE SPECIFICATION (MANDATORY)

Every component MUST implement the error state using these strict requirements:

### Visual Indicators
- **Border**: Use `--color-error` as the primary indicator.
- **Background**: Use `--color-error-light` for subtle context.
- **Label/Message/Icon**: Use `--color-error` for maximum attention.
- **Hint/Muted Text**: Use `--color-error-muted` for secondary information.

### Behavior
- **Feedback**: Provide subtle animation feedback (e.g., shake or pulse) during state transitions.
- **Motion**: Respect `prefers-reduced-motion` for all state-change animations.
- **Adaptation**: Hint text should adapt to avoid cluttering the error context.

### Accessibility 
- **Focus Visibility**: Keyboard focus MUST remain visible and high-contrast in the error state.
- **WCAG 2.1**: Ensure error colors meet contrast requirements across all themes.
- **Implementation**: Use the `<ErrorMessage>` component which utilizes `.u-error-wrapper` (with `.is-visible` when active) and `.u-error-content` utility classes. Component-specific border/color logic goes in `[name].states.css`. Do NOT duplicate error typography or gaps in component CSS.

### 🎨 ERROR COLOR SYSTEM
| ELEMENT | TOKEN | PURPOSE |
| :--- | :--- | :--- |
| **Border** | `--color-error` | Primary indicator |
| **Error Message** | `--color-error` | Clear communication |
| **Error Icon** | `--color-error` | Visual indicator |
| **Label (Error)** | `--color-error` | Attention grabber |
| **Hint (Error)** | `--color-error-muted` | Secondary indicator |
| **Background** | `--color-error-light` | Subtle context |
| **Muted Text** | `--color-error-muted` | Readable but not alarming |
