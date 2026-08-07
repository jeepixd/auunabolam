## 2024-05-24 - Dynamic ARIA labels on Icon-only Toggle Buttons
**Learning:** For interactive UI elements lacking text like microphone/camera toggles that use icons instead of text, static `aria-label` attributes aren't sufficient. Their state (e.g., "Mute" vs. "Unmute") needs to be correctly conveyed to screen readers after user interaction.
**Action:** When updating the visual state (icon/color) of a toggle button in JavaScript, always simultaneously update its `aria-label` attribute to reflect the new action the button will perform.
