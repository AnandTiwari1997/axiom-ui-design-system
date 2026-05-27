# Axiom-UI OpenSpec: Responsive Design

This document defines the rules for fluidity, touch interaction, and device adaptability in the **Axiom-UI** system.

## 📱 RESPONSIVE DESIGN ARCHITECTURE

1.  **Intrinsic-First Design**: Components must adapt to their container size before relying on viewport media queries.
2.  **Fluid Typography & Spacing (The Clamp Pattern)**: Avoid static `rem` or `px`. Use `clamp()` to scale values fluidly between mobile (375px) and desktop (1440px).
    - **Syntax**: `var(--prop): clamp([min], [slope], [max]);`
3.  **Container Queries**:
    - Preferred for components that change layout based on where they are placed.
    - **Warning**: Using `container-type: inline-size` on the component root can hide the component if a wrapper is not provided.
4.  **Touch Targets (The Invisible Hit-Area)**:
    - All interactive elements must have a minimum hit area of **44px x 44px**.
    - **Implementation**: For small variants (e.g., `.ax-btn--size-sm`), use an invisible `::after` pseudo-element to expand the clickable area without changing the visual border.
5.  **Mobile-First Progressive Enhancement**:
    - **Base Style**: Represents the narrowest/mobile version.
    - **Enhancements**: Larger screen overrides or enhancements go in `variants.css` or `layout.css`.
6.  **Hover Safety**: Wrap `:hover` states in `@media (hover: hover)` to prevent "sticky hover" on touch devices.
