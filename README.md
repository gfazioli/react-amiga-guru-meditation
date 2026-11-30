<div align="center">

<img src="./assets/logo.svg" alt="" width="220" />

# react-amiga-guru-meditation

**A React Error Boundary styled like the Amiga Guru Meditation.**

[![npm version](https://img.shields.io/npm/v/react-amiga-guru-meditation?style=flat-square&color=ef4444)](https://www.npmjs.com/package/react-amiga-guru-meditation)
[![bundle size](https://img.shields.io/bundlephobia/minzip/react-amiga-guru-meditation?style=flat-square&label=gzip&color=ef4444)](https://bundlephobia.com/package/react-amiga-guru-meditation)
[![types](https://img.shields.io/npm/types/react-amiga-guru-meditation?style=flat-square&color=ef4444)](https://www.npmjs.com/package/react-amiga-guru-meditation)
[![downloads](https://img.shields.io/npm/dm/react-amiga-guru-meditation?style=flat-square&color=ef4444)](https://www.npmjs.com/package/react-amiga-guru-meditation)
[![license](https://img.shields.io/npm/l/react-amiga-guru-meditation?style=flat-square&color=ef4444)](./LICENSE)

[![Share on X](https://img.shields.io/badge/X-000000?style=flat-square&logo=x&logoColor=white)](https://twitter.com/intent/tweet?text=react-amiga-guru-meditation%20%E2%80%94%20a%20React%20Error%20Boundary%20that%20panics%20in%20style%2C%20Amiga%20Guru%20Meditation%20edition.&url=https%3A%2F%2Fgfazioli.github.io%2Freact-amiga-guru-meditation%2F)
[![Share on LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logoColor=white)](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgfazioli.github.io%2Freact-amiga-guru-meditation%2F)
[![Share on Facebook](https://img.shields.io/badge/Facebook-1877F2?style=flat-square&logo=facebook&logoColor=white)](https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fgfazioli.github.io%2Freact-amiga-guru-meditation%2F)
[![Share on Bluesky](https://img.shields.io/badge/Bluesky-0285FF?style=flat-square&logo=bluesky&logoColor=white)](https://bsky.app/intent/compose?text=react-amiga-guru-meditation%20%E2%80%94%20a%20React%20Error%20Boundary%20that%20panics%20in%20style%2C%20Amiga%20Guru%20Meditation%20edition.%20https%3A%2F%2Fgfazioli.github.io%2Freact-amiga-guru-meditation%2F)
[![Share on Threads](https://img.shields.io/badge/Threads-000000?style=flat-square&logo=threads&logoColor=white)](https://www.threads.net/intent/post?text=react-amiga-guru-meditation%20%E2%80%94%20a%20React%20Error%20Boundary%20that%20panics%20in%20style%2C%20Amiga%20Guru%20Meditation%20edition.%20https%3A%2F%2Fgfazioli.github.io%2Freact-amiga-guru-meditation%2F)

[**Live playground →**](https://gfazioli.github.io/react-amiga-guru-meditation/) ・
[**v3 → v4 guide →**](https://gfazioli.github.io/react-amiga-guru-meditation/upgrade/) ・
[**Changelog**](./CHANGELOG.md)

---

[<kbd> <br/> ❤️ If this component has been useful to you or your team, please consider becoming a sponsor <br/> </kbd>](https://github.com/sponsors/gfazioli?o=esc)

</div>

<div align="center">
  <p><img src="https://raw.githubusercontent.com/gfazioli/gfazioli/master/glancecard/react-amiga-guru-meditation.svg" width="880" alt="react-amiga-guru-meditation at a glance, refreshed daily: commits, releases, stars, issues and pull requests, a year of commit activity, the weekly rhythm, languages, latest commits and releases, contributors" /><br>
  <sub>Made with <a href="https://github.com/gfazioli/glancecard">glancecard</a> · refreshed daily</sub></p>
</div>

<br/>

> A drop-in React Error Boundary with the iconic red-on-black blink of the Amiga Guru Meditation. Same contract as `react-error-boundary` (`fallback`, `fallbackRender`, `onError`, `onReset`, `resetKeys`), themeable via CSS variables, zero runtime dependencies, ~2 KB gzipped.

- 🛡️ **Real Error Boundary** — catches errors during rendering, lifecycle, and constructors.
- ♿ **Accessible** — `role="alert"`, `aria-live="assertive"`, `prefers-reduced-motion` aware.
- 🎨 **Themeable via CSS variables** — no provider, scope themes with any selector.
- 📦 **Zero runtime dependencies** — only React as a peer dependency.
- 🪶 **Tiny** — ~2 KB ESM gzipped, tree-shakeable, dual ESM + CJS.
- ⌨️ **TypeScript-first** — full type declarations included.
- 🖥️ **Inline or fullscreen** — render inline by default, opt into a portal-mounted Amiga takeover with one prop.
- 🖱️ **Press left mouse button to continue** — a click on the default screen resets the boundary, as the title says; keyboard users get a Continue button.

## Install

```bash
npm install react-amiga-guru-meditation
# or
pnpm add react-amiga-guru-meditation
# or
yarn add react-amiga-guru-meditation
```

Requires React 18 or newer.

## Usage

```tsx
import { AmigaErrorBoundary } from "react-amiga-guru-meditation";
import "react-amiga-guru-meditation/styles.css";

export function App() {
  return (
    <AmigaErrorBoundary>
      <Dashboard />
    </AmigaErrorBoundary>
  );
}
```

The stylesheet must be imported once in your app (root layout, entry file, or wherever you prefer).

### With error reporting and reset

```tsx
<AmigaErrorBoundary
  onError={(err, info) => report(err, info)}
  resetKeys={[userId]}
  onReset={() => refetch()}
>
  <Dashboard />
</AmigaErrorBoundary>
```

A click anywhere on the default screen (the whole screen with `portal`) continues: the boundary resets and `onReset` gets `{ reason: "imperative" }`. Clicks inside the component stack don't count, and keyboard or screen-reader users get a Continue button, hidden until it has focus. A custom `fallback` or `fallbackRender` decides for itself.

`onContinue` is called on every continue, after the reset. It also lets a screen forced on with `show` continue, where there is nothing to reset: a 404 page can send the reader home.

```tsx
<AmigaErrorBoundary show title="Page not found. Press left mouse button to continue." onContinue={() => navigate("/")} />
```

### Custom fallback

```tsx
<AmigaErrorBoundary
  fallbackRender={({ error, resetErrorBoundary }) => (
    <div role="alert">
      <p>{error.message}</p>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  )}
>
  <Dashboard />
</AmigaErrorBoundary>
```

### Fullscreen Amiga takeover

```tsx
<AmigaErrorBoundary portal>
  <App />
</AmigaErrorBoundary>
```

`portal` accepts `boolean | string | HTMLElement` — a string is used as the container element id; an element is used as the portal target directly.

With `portal`, `className` and `style` go on the full-screen element, so CSS variables passed through `style` theme the whole screen, border and blink included.

### `useAmigaGuru` hook

For triggering errors from function components (useful in async handlers):

```tsx
import { useAmigaGuru } from "react-amiga-guru-meditation";

function SaveButton() {
  const guru = useAmigaGuru();
  return (
    <button
      onClick={async () => {
        try {
          await save();
        } catch (e) {
          guru(e); // re-thrown during render so the nearest boundary catches it
        }
      }}
    >
      Save
    </button>
  );
}
```

### Showcase mode

For previews, storybooks, or marketing pages, force the error UI without a real error:

```tsx
<AmigaErrorBoundary show error={new Error("preview")}>
  <App />
</AmigaErrorBoundary>
```

## Theming

All visual properties are exposed as CSS custom properties. Override them on any selector to theme one boundary, a section, or the whole app:

```css
.guru-theme {
  --ragm-fg: #33ff66;
  --ragm-bg: #001a06;
  --ragm-border-width: 4px;
  --ragm-blink-duration: 1.4s;
  --ragm-font-family: "JetBrains Mono", monospace;
}
```

Or pass them inline via `style`:

```tsx
<AmigaErrorBoundary
  style={{
    "--ragm-fg": "#0f0",
    "--ragm-bg": "#001a06",
  } as React.CSSProperties}
>
  <App />
</AmigaErrorBoundary>
```

### Available CSS variables

| Variable | Default | Notes |
|---|---|---|
| `--ragm-fg` | `#ff2222` | Foreground (text + border + blink color). |
| `--ragm-bg` | `#000000` | Background. |
| `--ragm-border-width` | `6px` | |
| `--ragm-border-style` | `solid` | |
| `--ragm-blink-duration` | `1s` | Set `0s` to stop the blink (or use the `noBlink` prop). |
| `--ragm-font-family` | `"Times New Roman", Times, serif` | |
| `--ragm-font-size` | `18px` | |
| `--ragm-font-weight` | `400` | |
| `--ragm-line-height` | `1.4` | |
| `--ragm-padding` | `24px` | |
| `--ragm-z-index` | `9999` | |
| `--ragm-mono-family` | system mono stack | Used for the error code and component stack. |

## Props

| Prop | Type | Description |
|---|---|---|
| `children` | `ReactNode` | What to render when there's no error. |
| `fallback` | `ReactNode` | Static fallback UI rendered on error. |
| `fallbackRender` | `(props) => ReactNode` | Render-prop fallback. Receives `{ error, errorInfo, resetErrorBoundary }`. Takes priority over `fallback`. |
| `onError` | `(err, info) => void` | Called once per caught error. Useful for logging / Sentry / etc. |
| `onReset` | `({ reason }) => void` | Called when the boundary resets. `reason` is `"imperative"` (`resetErrorBoundary()`, or a click on the default screen) or `"keys"`. |
| `onContinue` | `() => void` | Called when the reader continues from the default screen (a click, or its Continue button), after the reset. Makes a `show` screen continuable too. |
| `resetKeys` | `readonly unknown[]` | When any value changes (shallow), the boundary auto-resets. |
| `show` | `boolean` | Force the error UI to render even without a real error. |
| `error` | `Error` | A pre-built error to display when `show` is true (or to override the caught one). |
| `portal` | `boolean \| string \| HTMLElement` | Render the fallback through a portal. `true` mounts a `<div id="amiga-guru">` on body; a string is used as the container id; an element is used as the explicit target. |
| `title` | `ReactNode` | Title text. Default: *"Software Failure. Press left mouse button to continue."* |
| `formatGuru` | `(error) => ReactNode` | Override the message line. Default: `error.message`. |
| `showDetails` | `boolean` | Show the collapsible component stack. Default: `true`. |
| `noBlink` | `boolean` | Disable the blink animation, inline and in a portal. |
| `className`, `style` | — | Applied to the screen: the box inline, the full-screen element with `portal`. |

The exported alias `GuruMeditation` is the same component under a shorter, more retro name.

## Migrating from v3

`backgroundColor` / `color` props are gone (use CSS variables), the rendering is now inline by default (pass `portal` for the v3 takeover behavior), and a full `react-error-boundary`-style API has been added. See the [v3 → v4 guide](https://gfazioli.github.io/react-amiga-guru-meditation/upgrade/) for a step-by-step migration walkthrough.

## Other Undolog components

Small, accessible React components — same philosophy, same toolchain, zero runtime dependencies:

- **[react-toggle-component](https://gfazioli.github.io/react-toggle/)** — an accessible toggle/switch with CSS-variable theming. ([npm](https://www.npmjs.com/package/react-toggle-component) · [GitHub](https://github.com/gfazioli/react-toggle))
- **[@gfazioli/react-flip](https://gfazioli.github.io/react-flip/)** — wrap any two faces and animate a 3D rotation between them. ([npm](https://www.npmjs.com/package/@gfazioli/react-flip) · [GitHub](https://github.com/gfazioli/react-flip))
- **[@gfazioli/react-tilt](https://gfazioli.github.io/react-tilt/)** — interactive 3D tilt cards with parallax, glare, light, shadow, gyroscope, and spring physics. ([npm](https://www.npmjs.com/package/@gfazioli/react-tilt) · [GitHub](https://github.com/gfazioli/react-tilt))

## License

MIT — © Giovambattista Fazioli

## Sponsor

If this project saves you time (or made you laugh in production), consider [sponsoring on GitHub](https://github.com/sponsors/gfazioli) — it directly supports continued maintenance and new releases.

<div align="center">

[<kbd> <br/> ❤️ If this component has been useful to you or your team, please consider becoming a sponsor <br/> </kbd>](https://github.com/sponsors/gfazioli?o=esc)

</div>

---

## Share

If this project is useful to you, help spread the word:

<p align="center">
  <a href="https://twitter.com/intent/tweet?text=react-amiga-guru-meditation%20%E2%80%94%20a%20React%20Error%20Boundary%20that%20panics%20in%20style%2C%20Amiga%20Guru%20Meditation%20edition.&amp;url=https%3A%2F%2Fgfazioli.github.io%2Freact-amiga-guru-meditation%2F"><img src="https://img.shields.io/badge/X-000000?style=flat-square&logo=x&logoColor=white" alt="Share on X" /></a>
  <a href="https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgfazioli.github.io%2Freact-amiga-guru-meditation%2F"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logoColor=white" alt="Share on LinkedIn" /></a>
  <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fgfazioli.github.io%2Freact-amiga-guru-meditation%2F"><img src="https://img.shields.io/badge/Facebook-1877F2?style=flat-square&logo=facebook&logoColor=white" alt="Share on Facebook" /></a>
  <a href="https://bsky.app/intent/compose?text=react-amiga-guru-meditation%20%E2%80%94%20a%20React%20Error%20Boundary%20that%20panics%20in%20style%2C%20Amiga%20Guru%20Meditation%20edition.%20https%3A%2F%2Fgfazioli.github.io%2Freact-amiga-guru-meditation%2F"><img src="https://img.shields.io/badge/Bluesky-0285FF?style=flat-square&logo=bluesky&logoColor=white" alt="Share on Bluesky" /></a>
  <a href="https://www.threads.net/intent/post?text=react-amiga-guru-meditation%20%E2%80%94%20a%20React%20Error%20Boundary%20that%20panics%20in%20style%2C%20Amiga%20Guru%20Meditation%20edition.%20https%3A%2F%2Fgfazioli.github.io%2Freact-amiga-guru-meditation%2F"><img src="https://img.shields.io/badge/Threads-000000?style=flat-square&logo=threads&logoColor=white" alt="Share on Threads" /></a>
</p>

