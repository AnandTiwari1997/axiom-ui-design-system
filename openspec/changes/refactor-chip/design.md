## Context

The current Chip component styling under `css-core/src/components/chip/` is well-modularized but contains a critical architectural violation: its selected state hardcodes background and colors to `--color-primary` and `--color-on-primary`. This breaks design themes for custom accents (e.g. secondary indigo chips, success green chips, etc.) as all selected states look identically blue. Additionally, the React package does not have a local modular stylesheet and has a stray duplicate component file (`Chips.tsx`) causing confusion. The `ChipProps` prop definition also lacks native HTML attributes support and fails to map `error` accent to the core CSS `danger` class.

## Goals / Non-Goals

**Goals:**
- Resolve the selection state violation in `chip.states.css` by mapping visual background, border, and text colors to the parent component's computed accents (`--ax-chip-accent`, `--ax-chip-on-accent`).
- Create `Chip.css` in the React package to cleanly link it to the core modular styles via `@import`.
- Refactor `Chip.tsx` to extend native HTML `div` attributes, spread rest props, and map `error` accent to `danger` class modifier.
- Delete the redundant stray duplicate file `Chips.tsx`.

**Non-Goals:**
- Changing basic BEM selector structures (`.ax-chip`, `.ax-chip__label`, etc.) or layout spacing scales.

## Decisions

### 1. Dynamic Selected Colors (Accent-aware selected state)
Enforce Rule 17 (Variable-only Variant Mandate) in `chip.states.css`:
```css
.ax-chip.ax-chip--selected {
  --ax-private-chip-bg: var(--ax-chip-accent);
  --ax-private-chip-color: var(--ax-chip-on-accent);
  --ax-private-chip-border-color: var(--ax-chip-accent);
}
```
*Rationale*: Using logical CSS variables instead of hardcoded primitive tokens enables secondary, success, warning, danger, and info accents to dynamically display correct selection backgrounds without requiring complex selector composition blocks.

### 2. Error/Danger Accent Translation
The React component prop accepts `accent="error"`. Since Axiom-UI's core BEM selector standard dictates `danger` (to avoid lint issues and match other components), `Chip.tsx` will map the prop:
```typescript
const bemAccent = accent === "error" ? "danger" : accent;
```
This is fully backwards-compatible while ensuring correct class generation.

### 3. Native Attribute Spreading & Accessibility
Update `ChipProps` to extend `React.HTMLAttributes<HTMLDivElement>`. Spreading `style` and `...rest` attributes allows users to leverage local shadow variable overrides (e.g. `style={{ "--chip-radius": "4px" }}`).

## Risks / Trade-offs

- **[Risk]** Text contrast issues in selected states on customized container surfaces.
  - *Mitigation*: Ensure high-contrast theme tokens are set inside `--ax-chip-on-accent` which defaults to standard on-accent container colors.
