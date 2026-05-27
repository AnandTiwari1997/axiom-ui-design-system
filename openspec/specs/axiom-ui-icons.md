# Axiom-UI Icons Standard

This document defines the technical and visual standards for the **Axiom-UI Icons** system.

## 1. Visual Fidelity

*   **1px Stroke Mandate**: Every icon must be refactored to a consistent **1px stroke weight**. No mixed stroke widths are allowed within the library.
*   **Geometric Precision**: Icons should favor rounded geometric shapes that pair with the Axiom-UI typography.
*   **ViewBox**: All icons must be authored on a **24x24** pixel grid unless specified otherwise.

## 2. Technical Implementation (CSS Mask)

Icons are rendered using the CSS Mask approach for high performance and easy theming.

### Implementation Pattern:
```css
[class^="ax-icon-"]:empty::after {
  content: "";
  display: block;
  width: 100%;
  height: 100%;
  background-color: currentColor;
  mask-image: var(--ax-icon-asset);
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
}
```

## 3. Theming & Depth

*   **Color**: Use `currentColor` to allow icons to inherit parent text color.
*   **Elevation**: Icons support the design system's **Tiered Shadow Variable Pattern**, allowing for subtle depth via shadow tokens.

## 4. Naming Convention

*   **Files**: `[name].svg`.
*   **CSS Classes**: `.ax-icon-[name]` for solid and `.ax-icon-[name]-outline` for outline variants.
