## Context

The current checkbox component does not follow the standard 7-file SMACSS architecture. It lacks full CSS tokenization and proper dark mode support, and accessibility could be improved. This refactor will align the checkbox with the rest of the Axiom UI v3 components.

## Goals / Non-Goals

**Goals:**
- Implement strict SMACSS 7-file architecture (base, layout, tokens, variants, states, interactions, index).
- Full CSS tokenization via shadow variables.
- Theme support via tiered CSS variables.
- Accessibility standards compliance (focus rings, state management).

**Non-Goals:**
- Modifying React components directly (this is a CSS-only refactor for now).
- Changing the visual design significantly (focusing on architecture, not redesign).

## Decisions

- **SMACSS 7-file Structure:** We will use 7 dedicated files (`index.css`, `checkbox.tokens.css`, `checkbox.base.css`, `checkbox.layout.css`, `checkbox.interactions.css`, `checkbox.states.css`, `checkbox.variants.css`) to split responsibilities clearly.
- **Shadow Variables Pattern:** We will use `--ax-private-checkbox-*` for internal modifications and `--ax-checkbox-*` for external API overrides to keep a clean interface.

## Risks / Trade-offs

- **Risk:** Existing consumers might break if they rely on hardcoded classes that we remove.
- **Mitigation:** We will keep the class names identical where possible and use `data-` attributes strictly for state if needed, ensuring backward compatibility in the DOM structure.
