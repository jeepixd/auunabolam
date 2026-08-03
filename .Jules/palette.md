## 2026-08-03 - Dynamic state feedback for media controls
**Learning:** When media control buttons (like mic/camera toggles) change state, their accessibility attributes (`aria-label` and `title`) must be updated dynamically so that screen readers announce the new function of the button rather than its previous state.
**Action:** Ensure JavaScript toggle functions update `aria-label` and `title` alongside visual changes like inner HTML and background colors.
