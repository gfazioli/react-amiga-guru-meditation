---
"react-amiga-guru-meditation": patch
---

`resetKeys`: when the new keys are what throws (switching to a user whose dashboard fails), the boundary now keeps the error on screen and calls `onError` once, as react-error-boundary does. Before, the commit that caught the error saw the keys change and reset straight away: `onReset({ reason: "keys" })` ran, the children threw again and `onError` ran a second time, so an error reporter received the same error twice. The next change of keys still resets.
