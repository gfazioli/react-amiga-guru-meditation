# Changelog

## 4.1.1

### Patch Changes

- c2889f4: `resetKeys`: when the new keys are what throws (switching to a user whose dashboard fails), the boundary now keeps the error on screen and calls `onError` once, as react-error-boundary does. Before, the commit that caught the error saw the keys change and reset straight away: `onReset({ reason: "keys" })` ran, the children threw again and `onError` ran a second time, so an error reporter received the same error twice. The next change of keys still resets.

## 4.1.0

### Minor Changes

- 7633ff5: `onContinue`: called when the reader continues from the default screen, after the reset; it also makes a screen forced on with `show` continuable, so a 404 can send the reader home (#41). With `portal`, `className` and `style` now go on the full-screen element, so CSS variables passed through `style` theme the whole screen, border and blink included; before, they reached only the box inside (#40). With a custom `fallback` or `fallbackRender` in a portal, they now style that full-screen element too, where before they were unused.

## 4.0.2

### Patch Changes

- 0f4bf86: Press left mouse button to continue: a click on the default Guru screen (the whole screen with `portal`) now resets the boundary, as its title always said, and calls `onReset({ reason: "imperative" })`. Clicks inside the component stack don't continue, and keyboard and screen-reader users get a Continue button that shows when focused. `noBlink` now stops the blink in a portal too: the portal's own border kept blinking before.

## 4.0.1

### Patch Changes

- Update dev dependencies and build/test tooling to their latest major versions (ESLint 10, Vite 8, Vitest 4, TypeScript 6, jsdom 29, react-hooks 7). No runtime code or public API changes — the published bundle is functionally identical.

All notable changes to this project will be documented in this file.

This project follows [Semantic Versioning](https://semver.org/). From v4 onwards, releases are managed with [Changesets](https://github.com/changesets/changesets); entries in this file after v4.0.0 are generated automatically.

## 4.0.0

Full rewrite. See the [v3 → v4 guide](https://gfazioli.github.io/react-amiga-guru-meditation/upgrade/) for migration steps.

### Breaking

- Drops React 16/17 support. Now requires `react >= 18` (peer).
- Removes the `styled-components` peer dependency. Theming uses standard CSS custom properties; the bundled stylesheet must be imported once: `import "react-amiga-guru-meditation/styles.css"`.
- Removes the `react-use` runtime dependency.
- Removes the `backgroundColor` and `color` props in favor of CSS variables (`--ragm-bg`, `--ragm-fg`, …).
- The error UI now renders **inline** by default. Pass `portal` to opt back into the full-bleed Amiga takeover (v3 always rendered through a portal at `document.body`).
- The component stack is now opt-out via `showDetails={false}` (was hidden by default in v3).

### Added

- `fallback` and `fallbackRender` props for fully custom error UIs (same contract as `react-error-boundary`).
- `onError(error, errorInfo)` callback for logging / error reporting.
- `onReset({ reason })` callback fired on reset (imperative or via `resetKeys`).
- `resetKeys` prop — when any value in the array changes, the boundary auto-resets.
- `useAmigaGuru()` hook — imperative trigger for function components.
- `GuruMeditation` exported as an alias of `AmigaErrorBoundary`.
- `role="alert"` and `aria-live="assertive"` on the fallback. `prefers-reduced-motion` is respected.
- `forwardRef`-style ref forwarding is **not** applicable (the component is a class), but the API is fully typed.
- Dual ESM + CJS build with full TypeScript declarations.
- Live theme builder, preset gallery, and a real "throw + catch + reset" demo on the docs site.

### Changed

- Toolchain: tsup (was tsc), pnpm (was yarn), ESLint flat config (was tslint), vitest + RTL (was enzyme), Vite docs site (was Docz/Gatsby).
- Build output moved from a committed `dist/` to a `tsup`-generated dual-format bundle, no longer committed.

## 3.x

See git history for changes prior to v4.
