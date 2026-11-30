---
"react-amiga-guru-meditation": minor
---

`onContinue`: called when the reader continues from the default screen, after the reset; it also makes a screen forced on with `show` continuable, so a 404 can send the reader home (#41). With `portal`, `className` and `style` now go on the full-screen element, so CSS variables passed through `style` theme the whole screen, border and blink included; before, they reached only the box inside (#40). With a custom `fallback` or `fallbackRender` in a portal, they now style that full-screen element too, where before they were unused.
