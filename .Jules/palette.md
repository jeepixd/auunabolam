## 2024-03-22 - Dynamic ARIA Labels in Media Controls
**Learning:** When toggling states like microphone and camera, updating visual icons isn't enough for screen readers. The `aria-label` and `title` must be updated dynamically via JS to reflect the actionable state.
**Action:** Always pair visual state toggles with corresponding `setAttribute('aria-label', ...)` updates.
