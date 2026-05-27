# Axiom-UI Component Specification: Progress Bar

## Overview
The **Progress Bar** component is a visual linear indicator demonstrating task completion status, downloading progress, or ongoing system operations. It serves to provide clear status updates to the user.

Its key accessibility goal is WCAG 2.1 AA compliance:
* The control SHALL declare a semantic progress bar role.
* The control SHALL update standard progress properties dynamically (`aria-valuemin="0"`, `aria-valuemax`, `aria-valuenow`).
* When the progress state is indeterminate (unknown duration), the specific value properties SHALL be omitted to prevent confusion for assistive screen readers.
* All active and passive states SHALL maintain high visual contrast ratios against page surface backgrounds.

---

## Anatomy
The Progress Bar component follows a strict, flat BEM element structure under the root `.ax-progress-bar` selector:

* **Root Container** (`.ax-progress-bar`)
  * **Header Group** (`.ax-progress-bar__header`)
    * **Label Group** (`.ax-progress-bar__label-group`)
      * **Label Text** (`.ax-progress-bar__label`)
      * **Icon Slot** (`.ax-progress-bar__icon`)
    * **Value Indicator** (`.ax-progress-bar__value`)
  * **Track** (`.ax-progress-bar__track`)
    * **Progress Fill** (`.ax-progress-bar__fill`)
  * **Footer Group** (`.ax-progress-bar__footer`)
    * **Error Message** (`.ax-progress-bar__error`)
    * **Hint Text** (`.ax-progress-bar__hint`)

---

## Properties (Prop Contract)

| Property Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `label` | `string` | `undefined` | Optional title or status label describing the active operation. |
| `value` | `number` | `0` | The current value of progress (clamped between `0` and `max`). |
| `max` | `number` | `100` | The upper limit representing 100% completion. |
| `variant` | `"default" \| "outline" \| "ghost"` | `"default"` | The container layout styling pattern. |
| `accent` | `"primary" \| "secondary" \| "success" \| "warning" \| "danger" \| "info"` | `"primary"` | The primary brand or status color mapping of the active fill bar and icons. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Height and layout spacing configuration. |
| `indeterminate` | `boolean` | `false` | When true, renders a looping infinite animation showing activity without a fixed progress value. |
| `icon` | `React.ReactNode` | `undefined` | Optional icon graphic to display in the header group. |
| `autoSuccess` | `boolean` | `false` | When true, automatically transitions the component to the success state (checkmark icon and success color) when progress reaches 100%. |
| `disabled` | `boolean` | `false` | When true, renders in a muted, inert visual style. |
| `error` | `string` | `undefined` | Optional validation or warning message. When defined, automatically forces the component into the error state. |
| `hint` | `string` | `undefined` | Secondary informative text shown beneath the track when no error is present. |
| `valueSuffix` | `string` | `""` | Appended text shown after the numeric percentage (e.g., `"%"`). |
| `className` | `string` | `undefined` | Additional custom CSS class names to apply to the root wrapper. |
| `style` | `React.CSSProperties` | `undefined` | Custom inline style rules for developer overrides. |

---

## Visual & Behavioral Standards

### 1. Default Behavior
* The track SHALL render as a continuous, subtle, low-contrast neutral horizontal capsule.
* The progress fill bar SHALL dynamically expand from left to right along the track, directly representing the computed completion percentage.
* The active fill bar and text values SHALL shift in accordance with the assigned semantic accent theme (e.g., vibrant blue for primary, emerald green for success, or amber for warning).

### 2. Hover & Interaction States
* When hovered, the track background color SHALL transition to a slightly darker or higher contrast neutral tone to provide subtle interactive feedback, indicating activity/focus, unless the component is disabled.

### 3. Indeterminate Activity State
* When the progress duration is unknown, the numeric value text and custom icons SHALL be hidden from view.
* The progress fill SHALL render as a sliding capsule that continuously loops from left to right across the track with a smooth, ease-in-out kinetic motion, indicating system processing.

### 4. Error & Validation State
* When an error message is defined, the progress bar SHALL immediately transition to a high-contrast danger color scheme.
* The track fill, label text, and footer text SHALL turn to the theme's designated error color.
* An error-indicator graphic (a geometric circle enclosing a cancellation cross) SHALL automatically populate the icon slot to draw clear visual attention.

### 5. Automatic Success Transition
* If automatic success is enabled and progress hits 100%, the entire component SHALL seamlessly transition to a success color scheme.
* A success-indicator checkmark icon SHALL automatically appear in the icon slot to signify absolute completion, replacing standard icons.

### 6. Disabled State
* The entire component, including all text blocks, icons, and fill bars, SHALL render at a reduced opacity level.
* All cursor interaction styles and hover feedback on the container or track elements SHALL be fully suppressed.

### 7. Size Calibration
* **Small (`sm`)**: A thin track height with condensed caption-level typography and tighter vertical gaps, ideal for micro-loading indicators.
* **Medium (`md`)**: The default track height and spacing, utilizing standard body-level typography.
* **Large (`lg`)**: A prominent, bold track layout with comfortable whitespace, robust fill height, and heading-level typography for major status updates.
