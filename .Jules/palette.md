## 2026-08-06 - Dynamic ARIA Labels on Stateful Buttons
**Learning:** For interactive UI elements like microphone and camera toggles that use icons without text, screen readers need dynamic feedback to understand the current action (e.g., changing from 'Mute microphone' to 'Unmute microphone' when the state changes), not just a static label.
**Action:** When updating the visual state (like colors or icons) of a toggle button via JavaScript, simultaneously update its `aria-label` attribute to describe the *next* available action to the user.
