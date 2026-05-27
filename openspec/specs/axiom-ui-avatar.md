# Avatar Component Specification

## Overview
The Avatar component is a visual representation of a user, team, or entity. It displays a profile picture, text initials fallback when no image is available, and an optional status presence indicator badge. It is designed to be highly legible and accessible, communicating identity and availability at a glance.

---

## Anatomy
The Avatar component conforms to a flat BEM-style HTML structure to maintain a highly predictable DOM tree.

* **Root (`.ax-avatar`)**: The outer container providing the sizing envelope, circular/rounded mask, borders, backgrounds, and the layout context for initials and badges.
  * **Image (`.ax-avatar__image`)**: The profile image element rendering the user photo, occupying the full area of the root and inheriting its rounding.
  * **Initials (`.ax-avatar__initials`)**: A text wrapper displaying 1- or 2-character initials when no photo is provided, positioned centrally.
  * **Badge (`.ax-avatar__badge`)**: A small absolute-positioned status indicator representing presence, situated in the bottom-right corner.

---

## Properties (Prop Contract)

| Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `src` | `string` | — | The source URL of the profile image. |
| `name` | `string` | — | The full name of the user, used to generate fallback initials if `src` is missing or fails to load. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Sizing envelope of the avatar container. |
| `variant` | `"default" \| "outline" \| "ghost"` | `"default"` | The visual styling style of the container. |
| `accent` | `"primary" \| "secondary"` | `"primary"` | The semantic brand color theme applied to the initials fallback or container borders. |
| `status` | `"online" \| "busy" \| "away" \| "offline"` | — | Optional presence indicator status. |
| `disabled` | `boolean` | `false` | Disables interactive feedback and dimming. |
| `isInteractive` | `boolean` | `false` | Enables cursor styling and hover/active visual feedback when not coupled to an `onClick` callback. |
| `onClick` | `function` | — | Click event handler. When provided, automatically enables interactive states and keyboard focus. |

---

## Visual & Behavioral Standards

### Layout & Sizing
* **Sizing Envelope**: The avatar container is perfectly square (1:1 ratio) with sizing determined by the sizing property:
  * **Small (`sm`)**: A compact footprint suited for tight, dense areas like nested inline lists or table cells.
  * **Medium (`md`)**: The default sizing scale, standard for headers, card headers, and chat messages.
  * **Large (`lg`)**: A prominent presentation ideal for profile pages, detailed modals, and dashboard hero displays.
* **Shape & Rounding**: The container utilizes rounded corners by default to establish a modern aesthetic.

### Fallback Behavior
* **Initials Fallback**: When no profile picture source is supplied or if the image fails to load, the component MUST render centralized, uppercase initials.
  * Initials are derived from the first letters of the first and last name (up to 2 characters). If only a single name is provided, a single character is rendered.
  * Text scales proportionally with the selected size to maintain comfortable legibility.
* **Aesthetic Variants**:
  * **Default**: The initials container displays a solid container background using the theme's semantic container color, and text colored in the contrasting contrast color.
  * **Outline**: The initials container displays a transparent background, colored border, and matching colored text using the active theme's accent color.
  * **Ghost**: The initials container displays a transparent background with no outer border, utilizing the active theme's accent color solely on the initials text.

### Presence Status Badge
* **Placement**: The status indicator dot sits positioned on the bottom-right corner of the avatar frame.
* **Visual Styling**:
  * The status dot is rendered as a solid circular badge.
  * It features a thick, solid outer ring that matches the background color of the surface on which the avatar is placed (creating a clean, masked cut-out effect).
* **Semantic Colors**:
  * **Online**: Represented by a vibrant, optimistic green.
  * **Busy**: Represented by a bright, urgent red.
  * **Away**: Represented by an amber/orange warning indicator.
  * **Offline**: Represented by a neutral gray.

### Interaction States (When Interactive)
* **Hover**: The entire avatar container dims or brightens slightly to respond to cursor proximity, indicating clickability.
* **Active (Pressed)**: The container scales down dynamically by a micro-amount to simulate a physical push-button action.
* **Focus**: The component renders a prominent, highly visible focus outline offset from the container's outer boundary.
* **Disabled**: All interaction behaviors are suppressed. The component becomes transparently dimmed, mouse triggers are disabled, and it is excluded from focus ring navigation.
