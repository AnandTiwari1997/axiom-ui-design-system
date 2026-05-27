# Design System Foundations: The "Lucid Architect" Framework

This document outlines the architectural foundations of the **Information Utility Design System**. The system is built on a philosophy of **Fluid Precision**, **Premium Kineticism**, and **Semantic Intent**.

---

## 1. Foundation: The Token System (`tokens.css`)

We use a CSS variable-first approach to ensure every value is semantic and themeable.

### **Color Architecture**

- **Foundation Palettes**: Full 50–950 scales for Blue (Primary), Slate (Ink), Stone (Neutral), Green (Success), Amber (Warning), Red (Error), and Purple (Accent).
- **Semantic Mapping**: Colors are mapped to functional roles (e.g., `--color-on-surface-variant`) instead of literal values, enabling effortless dark mode switching.

### **Fluid Sizing & Spacing**

- **The Clamp Method**: We avoid static breakpoints for spacing. Instead, we use `clamp()` to scale values fluidly between mobile (375px) and desktop (1440px).
- **Grid Architecture**: A 12-column master grid (`--grid-column-count`) with fluid gutters and "safe-zone" margins.

### **Architectural Details**

- **Rounding**: A consistent 7-step radius scale (`radius-xs` to `radius-2xl`, plus `radius-full`).
- **Elevation**: A 5-level shadow system (`shadow-l0` to `shadow-l4`) that adapts its intensity based on the theme.
- **Z-Index**: A standardized stacking order (`z-sticky`, `z-modal`, etc.) to prevent layout conflicts.

---

## 2. Layout & Utilities (`utilities.css`)

Our layout logic prioritizes **The Measurement Principle** (optimized line length for legibility).

- **The Main Spine**: A specialized `.main-reading-spine` utility that constrains content to 720px for optimal reading (45-75 characters per line).
- **Generic Responsive Columns**: A 12-column grid system with breakpoint-specific utilities (`.col-sm-x`, `.col-md-x`, `.col-lg-x`).
- **Semantic Stacking**: Vertical rhythm utilities (`.stack-md`, `.stack-lg`) to maintain consistent breathing room between functional modules.

---

## 3. Typography (`typography.css`)

Typography is built on a **Fluid Architect Scale**, ensuring headings are impactful on desktop but readable on mobile.

- **Display Classes**: Hero-level typography (`.type-display-xl`) for high-impact page headers.
- **Body Lead**: A specialized `.type-body-lead` class for AI-generated summaries and insights, optimized for cognitive processing.
- **Mono Scale**: Technical data mapping classes (`.type-mono`) using JetBrains Mono for code-like precision.

---

## 4. Kinetic Experience (`motion.css`)

The system isn't just static; it feels "alive" through premium motion tokens.

- **Entrance Keyframes**: Sophisticated entrance patterns like `slide-up-fade` (12px Y-axis shift) and `scale-in`.
- **Micro-Animations**: Interactive feel through `.hover-lift` and `.active-press` (the pressure effect).
- **Accessibility First**: A built-in `prefers-reduced-motion` strategy that ensures the system degrades gracefully for sensitive users.

---

## 5. Theme Orchestration (`themes.css` & `globals.css`)

- **Dual-Mode by Default**: Full support for Light and Dark modes using the `[data-theme="dark"]` attribute.
- **Global Reset**: A high-performance reset that optimizes font smoothing and ensures `box-sizing: border-box` across the entire application.

---

## Summary of Files

| File             | Responsibility                                                |
| :--------------- | :------------------------------------------------------------ |
| `tokens.css`     | Raw variables, colors, sizing, and architectural foundations. |
| `themes.css`     | Variable overrides for Dark and specialized Brand modes.      |
| `typography.css` | High-level semantic classes for text hierarchy.               |
| `utilities.css`  | Layout, grid, rounding, and spacing utility classes.          |
| `motion.css`     | Keyframes, entrance animations, and interactive feel.         |
| `globals.css`    | Orchestration, font imports, and global resets.               |

---

**Current Status**: Foundations are **Complete**.
**Next Phase**: Atomic Component Development (Buttons, Inputs, Cards).
