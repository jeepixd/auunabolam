## 2024-08-08 - Dynamic aria attributes lost on innerHTML updates
**Learning:** Updating a button state via `innerHTML` to swap icons causes the inner icon to lose `aria-hidden="true"`, and the parent button `aria-label` can become stale if not updated simultaneously.
**Action:** When updating a control via JavaScript, always explicitly manage all accessibility attributes (`aria-label`, `aria-pressed`, `aria-hidden` on children) alongside visual changes.
