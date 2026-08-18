## 2024-08-18 - Dynamic ARIA Labels for State Toggles
**Learning:** When implementing accessibility for state-toggling buttons (like mic/camera), static `aria-label`s on initial load are insufficient. Screen readers need to know the *current resulting action* when the state changes.
**Action:** Always pair visual state changes (like icon updates) with dynamic updates to `title` and `aria-label` attributes in the JavaScript handler to reflect the new state (e.g., swapping "Mute microphone" to "Unmute microphone").
