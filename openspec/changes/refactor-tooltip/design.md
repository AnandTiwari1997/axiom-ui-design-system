## Context

The React Tooltip component is being updated to align with the Axiom UI v3 standards, unifying style sheets and layout mechanisms with the core CSS component architecture. It will leverage the strict 7-file SMACSS architecture (base, layout, tokens, variants, states, interactions, index) in the core layer and export a highly customizable, robust, and accessible wrapper component.

## Goals / Non-Goals

**Goals:**
- Maintain alignment with the strict SMACSS 7-file structure (`index.css`, `tooltip.tokens.css`, `tooltip.base.css`, `tooltip.layout.css`, `tooltip.interactions.css`, `tooltip.states.css`, `tooltip.variants.css`).
- Full CSS tokenization via the shadow variables pattern (`--ax-private-tooltip-*` to `--ax-tooltip-*` API).
- High-fidelity dark and light mode support via tiered CSS custom properties, defaulting to slate dark style.
- Full compliance with WCAG 2.1 AA (proper keyboard focus triggers, `role="tooltip"`, aria properties, contrast ratios).
- Ensure safe floating layout positioning without overlapping content, utilizing scale-up/fade-in transitions.
- Disabling pointer events on the tooltip itself to ensure the floating element does not intercept cursor events.

**Non-Goals:**
- Completely rewriting the React wrapper component's internal hook state management if the standard hover/focus logic is already working, except to align CSS classes and accessibility properties.
- Integrating complex heavy external floating libraries (like Popper/Floating UI) if pure CSS or simple relative positioning meets the lightweight design goals.

## Decisions

- **SMACSS 7-file Synchronization:** Sync the CSS core components tooltip structure with the React component wrapper imports, ensuring the React Tooltip consumes the public CSS rules directly.
- **Shadow Variables Pattern:** Protect the design system boundaries by utilizing `--ax-private-tooltip-*` for default structural variables and routing overrides to `--ax-tooltip-*` for external consumer modifications.
- **Pointer Events Suppression:** Ensure the `.ax-tooltip` container has `pointer-events: none` configured globally to prevent the tooltip from blocking underlying clicks.
- **Accessibility Sync:** Dynamically associate trigger elements with the tooltip using `aria-describedby` or standard React/DOM event management to ensure keyboard screen readers are fully aware of the tooltip content.

## Risks / Trade-offs

- **Risk:** Absolute positioning of the tooltip relative to parent wrappers (`.ax-tooltip-wrapper`) can result in visual clipping if the parent container has `overflow: hidden`.
- **Mitigation:** Document this layout constraint clearly and allow consumers to adjust the positioning or override the container context using public CSS variables.
