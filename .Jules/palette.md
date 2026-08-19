## 2024-06-25 - Dynamic ARIA Labels on Toggle Buttons
**Learning:** In WebRTC applications, toggle buttons (like mic/camera) that change icons often leave screen reader users confused if only visual state changes. Initial static labels become inaccurate.
**Action:** Always dynamically update both `title` and `aria-label` properties via JavaScript alongside the visual changes (e.g., from 'Mute microphone' to 'Unmute microphone') to ensure accurate state communication.
