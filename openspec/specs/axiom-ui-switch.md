# Axiom-UI: Switch Specification

## Overview
The Switch is a compact, interactive binary control designed to instantly toggle single settings or preferences on and off. Visually, it provides high-contrast, kinetic feedback that simulates physical tactile resistance. From an accessibility standpoint, it operates as a standard WAI-ARIA `role="switch"`, offering keyboard navigation support and clear visual signaling across all screen resolutions.

---

## 1. Anatomy

A compliant Axiom-UI Switch MUST consist of:

- **Root (`.ax-switch`)**: The main `<label>` layout container distributing state, typography, and flex alignments.
  - **Input (`.ax-switch__input`)**: A hidden native `<input type="checkbox">` handling standard keyboard focus capture and logical checked state.
  - **Container (`.ax-switch__container`)**: An inline-block relative position anchor establishing the structural coordinate context for track and thumb.
    - **Track (`.ax-switch__track`)**: The pill-shaped visual slider track providing the active/inactive color background.
    - **Thumb (`.ax-switch__thumb`)**: The circular sliding toggle head indicating state through position.
  - **Content (`.ax-switch__content`)**: The vertical flex column wrapping supporting text elements.
    - **Label (`.ax-switch__label`)**: Primary descriptive field text.
    - **Hint (`.ax-switch__hint`)**: Secondary helper subtext.
    - **Error (`.ax-switch__error`)**: Critical warning message containing an inline semantic icon.

---

## 2. Properties (Prop Contract)

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `default \| outline` | `default` | `outline` inverts background fills when active, keeping the track canvas clear. |
| `size` | `sm \| md \| lg` | `md` | Scales structural width, height, track padding, thumb diameter, and typography. |
| `accent` | `primary \| secondary \| success \| warning \| danger \| info` | `primary` | Dictates semantic coloring of the active track, focus rings, and accent glows. |
| `label` | `string` | `undefined` | Primary text label displayed next to the toggle control. |
| `hint` | `string` | `undefined` | Secondary supporting text displayed below the label. |
| `error` | `string` | `undefined` | Validation warning text; when present, it overrides the hint text. |
| `disabled` | `boolean` | `false` | Disables interaction and reduces component opacity. |
| `checked` | `boolean` | `false` | Establishes the binary active/selected state. |

---

## 3. Visual & Behavioral Standards

### 3.1 Checked State Behavior

- **Unchecked (Inactive)**: The track background SHALL present a neutral, low-contrast fill color, bounded by a thin, clean border. The circular thumb remains aligned to the absolute left of the track container.
- **Checked (Active)**: The track background SHALL transition smoothly to the designated semantic `accent` color. The circular thumb SHALL glide horizontally to align at the absolute right boundary of the track container.
- **Outline Variant**: If the `variant` is set to `outline` and the switch is checked, the track background SHALL remain transparent or clear, while the track border and the circular thumb take on the designated semantic `accent` color.

### 3.2 Motion & Kinetic Physics

- **Thumb Transition**: The horizontal translation of the circular thumb SHALL be animated using a premium, rapid kinetic easement curve over a highly calibrated, responsive duration (150ms–200ms).
- **Active Press**: When pressed (mouse-down or touch-active), the thumb SHALL undergo a subtle horizontal scale expansion or minor physical squash-and-stretch before sliding, mimicking mechanical spring-loaded tactile resistance.

### 3.3 Focus & Interaction States

- **Hover**: Hovering the component SHALL visually darken the track border and project a soft, low-elevation drop shadow below the track container. If the switch is already checked, the hover outline/shadow SHALL dynamically integrate a percentage of the active accent color to maintain visual harmony.
- **Focus**: Keyboard focus SHALL render a dual-layered outer ring concentric with the track capsule, combining a clean inner buffer zone and a soft outer accent halo matching the designated `accent` color.

### 3.4 Validation & Terminal States

- **Error State**: The track border, primary label text, and error subtext SHALL shift immediately to the global warning/danger color. The error status SHALL supersede standard hover border colors to preserve safety signaling.
- **Disabled State**: The complete component SHALL fade in visual density (opacity reduced), and all hover shadows, sliding motions, keyboard focusing, and cursor pointer events SHALL be entirely suppressed.
