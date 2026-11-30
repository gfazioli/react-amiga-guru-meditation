---
"react-amiga-guru-meditation": patch
---

Press left mouse button to continue: a click on the default Guru screen (the whole screen with `portal`) now resets the boundary, as its title always said, and calls `onReset({ reason: "imperative" })`. Clicks inside the component stack don't continue, and keyboard and screen-reader users get a Continue button that shows when focused. `noBlink` now stops the blink in a portal too: the portal's own border kept blinking before.
