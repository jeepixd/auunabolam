## 2023-10-27 - Dynamic ARIA Labels for Toggles
**Learning:** For toggle buttons (like mic/camera on/off), static `aria-label`s can be misleading because the state changes. Providing just "Toggle Mic" isn't clear enough about the resulting state.
**Action:** When a button toggles a state, ensure that both its `aria-label` and `title` attributes are updated dynamically in Javascript to reflect the *action* that will occur next (e.g., "Mute Microphone" when unmuted, "Unmute Microphone" when muted). This pattern should be standard for all state-toggling icon buttons.
