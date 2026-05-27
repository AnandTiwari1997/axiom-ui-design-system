## Context

The React Switch component is being updated to align with the Axiom UI v3 standards, unifying style sheets and layout mechanisms with the core CSS component architecture. It will leverage the strict 7-file SMACSS architecture (base, layout, tokens, variants, states, interactions, index) in the core layer and export a highly customizable, robust, and accessible wrapper component.

## Goals / Non-Goals

**Goals:**
- Maintain alignment with the strict SMACSS 7-file structure (`index.css`, `switch.tokens.css`, `switch.base.css`, `switch.layout.css`, `switch.interactions.css`, `switch.states.css`, `switch.variants.css`).
- Full CSS tokenization via the shadow variables pattern (`--ax-private-switch-*` to `--ax-switch-*` API).
- Seamless, high-fidelity dark and light mode support via tiered CSS custom properties.
- Full compliance with WCAG 2.1 AA (keyboard focus visibility, dual-layered concentric focus rings, interaction pointer targets).
- Calibrated kinetic motion physics (spring-loaded toggle stretch-and-squash on hover/press).

**Non-Goals:**
- Completely rewriting the structural HTML/DOM of the React Switch unless required for class name alignment or accessibility attributes.
- Designing a different toggle visual concept outside of the pill-shaped slider.

## Decisions

- **SMACSS 7-file Synchronization:** Sync the CSS core components switch structure with the React component wrapper imports, ensuring the React Switch uses the public API CSS rules directly.
- **Shadow Variables Pattern:** Protect the design system boundaries by utilizing `--ax-private-switch-*` for default structural variables and routing overrides to `--ax-switch-*` for external consumer modifications.
- **Outline Variant:** Ensure outline checked states cleanly invert background fills while maintaining full accessibility visibility.

## Risks / Trade-offs

- **Risk:** Existing consumers of the React Switch might have custom CSS targets relying on old monolithic class rules or hardcoded styles.
- **Mitigation:** Retain class names identical where possible and use standard CSS custom property APIs as the primary mechanism for custom configurations going forward.
