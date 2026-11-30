import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { AmigaErrorBoundary } from "react-amiga-guru-meditation";
import { TRIGGERS } from "../data/triggers";
import { configToCSSVars, useThemeConfig } from "../hooks/useThemeConfig";

function Bomb({ message }: { message: string }): never {
  throw new Error(message);
}

/** The Guru in small, in the colours it will have: a box, its border, its two lines. */
function GuruGlyph() {
  return (
    <svg className="hero-cta-guru-icon" width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="18"
        height="12"
        fill="var(--hero-guru-bg)"
        stroke="var(--hero-guru-fg)"
        strokeWidth="2"
      />
      <path d="M5 5.5h10M7 8.5h6" stroke="var(--hero-guru-fg)" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * "Create Exception": a real error, thrown while rendering, inside a real AmigaErrorBoundary
 * that takes the whole screen (`portal`), in the builder's current theme. A click anywhere,
 * Enter on the Guru's Continue button or Escape continues; the focus comes back here.
 */
export function CreateException() {
  const { config } = useThemeConfig();
  const [message, setMessage] = useState<string | null>(null);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const boundary = useRef<AmigaErrorBoundary>(null);
  const clicks = useRef(0);
  const armed = message !== null;

  useEffect(() => {
    if (!armed) return undefined;
    const app = document.getElementById("app");
    const root = document.documentElement;
    const trigger = button.current;
    const overflow = root.style.overflow;
    // The page under the Guru: out of reach of the Tab key and the wheel while it is up
    if (app) app.inert = true;
    root.style.overflow = "hidden";
    // The keyboard lands on the Guru's own Continue button; the portal mounts a render after the catch
    const frame = requestAnimationFrame(() => host?.querySelector<HTMLButtonElement>("button")?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") boundary.current?.resetErrorBoundary();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      root.style.overflow = overflow;
      if (app) app.inert = false;
      // Back where the reader was
      trigger?.focus();
    };
  }, [armed, host]);

  const buttonStyle = { "--hero-guru-fg": config.fg, "--hero-guru-bg": config.bg } as CSSProperties;

  return (
    <>
      <button
        ref={button}
        type="button"
        className="btn btn-secondary hero-cta-guru"
        style={buttonStyle}
        aria-describedby="create-exception-hint"
        onClick={() => setMessage(TRIGGERS[clicks.current++ % TRIGGERS.length]!.message)}
      >
        <GuruGlyph />
        Create Exception
      </button>
      <span id="create-exception-hint" className="visually-hidden">
        Throws a real error: the Guru Meditation takes over the screen. Click anywhere, or press Escape, to continue.
      </span>

      {/* The takeover's own element, on <body>: the effect above finds the Continue button in it */}
      {createPortal(<div ref={setHost} />, document.body)}

      <AmigaErrorBoundary
        ref={boundary}
        portal={host ?? false}
        // With a portal, `style` lands on the full-screen element: the whole screen takes the theme
        style={configToCSSVars(config) as CSSProperties}
        showDetails={config.showDetails}
        noBlink={config.noBlink}
        onError={error => console.warn("[demo] caught:", error.message)}
        // Stop throwing, or the bomb goes off again on the next render
        onReset={() => setMessage(null)}
      >
        {armed ? <Bomb message={message} /> : null}
      </AmigaErrorBoundary>
    </>
  );
}
