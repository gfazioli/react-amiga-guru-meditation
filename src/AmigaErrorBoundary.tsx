import { Component, useCallback, useEffect, useState } from "react";
import type { CSSProperties, ErrorInfo, MouseEvent, ReactNode } from "react";
import { createPortal } from "react-dom";
import styles from "./AmigaErrorBoundary.module.css";

export interface AmigaFallbackRenderProps {
  error: Error;
  errorInfo: ErrorInfo | null;
  resetErrorBoundary: () => void;
}

export type AmigaPortalTarget = boolean | string | HTMLElement;

export interface AmigaErrorBoundaryProps {
  children?: ReactNode;

  /** Render-prop fallback. Takes priority over `fallback`. */
  fallbackRender?: (props: AmigaFallbackRenderProps) => ReactNode;

  /** Static fallback ReactNode rendered when an error is caught. */
  fallback?: ReactNode;

  /** Called when an error is caught. Useful for logging or error reporting. */
  onError?: (error: Error, errorInfo: ErrorInfo) => void;

  /** Called when the boundary is reset (imperatively or via resetKeys change). */
  onReset?: (details: { reason: "imperative" | "keys" }) => void;

  /**
   * Called when the reader continues from the default screen: a click on it, or its Continue
   * button. A caught error resets first. Setting it lets a `show` screen continue too: it takes
   * the click and offers the Continue button, though there is nothing to reset.
   */
  onContinue?: () => void;

  /** When any value in this array changes (shallow equality), the boundary auto-resets. */
  resetKeys?: ReadonlyArray<unknown>;

  /** Force the error UI to render even without a real error. Useful for showcase/preview. */
  show?: boolean;

  /** A pre-built error to display when `show` is true (or to override the caught one). */
  error?: Error;

  /**
   * Render the error UI through a React portal at the document level (Amiga-style takeover).
   *  - `false` (default): render inline where the boundary is mounted.
   *  - `true`: render in a portal under a div appended to `document.body`.
   *  - `string`: id of the portal container element (created if missing).
   *  - `HTMLElement`: explicit portal target.
   */
  portal?: AmigaPortalTarget;

  /** Title text. Default: "Software Failure. Press left mouse button to continue." */
  title?: ReactNode;

  /** Override the message line. Receives the caught error. Default: "Guru Meditation: {error.message}". */
  formatGuru?: (error: Error) => ReactNode;

  /** Show collapsible details with the component stack. Default: true. */
  showDetails?: boolean;

  /** Disable the blink animation. Default: false. */
  noBlink?: boolean;

  /** Extra class name for the screen: the box inline, the full-screen element with `portal`. */
  className?: string;

  /** Inline styles for the screen, as `className`. Useful to set CSS variables. */
  style?: CSSProperties;
}

interface State {
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

const DEFAULT_TITLE = "Software Failure. Press left mouse button to continue.";

function cx(...names: (string | false | null | undefined)[]) {
  return names.filter(Boolean).join(" ");
}

function shallowDiff(a: ReadonlyArray<unknown> | undefined, b: ReadonlyArray<unknown> | undefined): boolean {
  if (a === b) return false;
  if (!a || !b) return true;
  if (a.length !== b.length) return true;
  for (let i = 0; i < a.length; i += 1) {
    if (!Object.is(a[i], b[i])) return true;
  }
  return false;
}

export class AmigaErrorBoundary extends Component<AmigaErrorBoundaryProps, State> {
  static displayName = "AmigaErrorBoundary";

  override state: State = { error: null, errorInfo: null };

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { error };
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ errorInfo });
    this.props.onError?.(error, errorInfo);
  }

  override componentDidUpdate(prevProps: AmigaErrorBoundaryProps, prevState: State) {
    // Only an error already on screen resets: when the new keys are what throws, the commit that
    // catches the error is the one whose keys changed, and resetting there would throw it again.
    if (
      prevState.error !== null &&
      this.state.error !== null &&
      shallowDiff(prevProps.resetKeys, this.props.resetKeys)
    ) {
      this.resetWithReason("keys");
    }
  }

  resetErrorBoundary = () => {
    this.resetWithReason("imperative");
  };

  /** "Press left mouse button to continue": a click on the Guru resets the boundary. */
  private handleContinue = (event: MouseEvent<HTMLElement>) => {
    // The component stack stays usable: opening it is not a request to continue.
    // Only our own <details> counts, not one the app wrapped the boundary in.
    const details = event.target instanceof Element ? event.target.closest("details") : null;
    if (details && event.currentTarget.contains(details)) return;
    this.resetErrorBoundary();
    this.props.onContinue?.();
  };

  private resetWithReason(reason: "imperative" | "keys") {
    if (this.state.error === null && this.state.errorInfo === null) return;
    this.setState({ error: null, errorInfo: null });
    this.props.onReset?.({ reason });
  }

  override render() {
    const { error: caught, errorInfo } = this.state;
    const {
      show = false,
      error: forcedError,
      fallback,
      fallbackRender,
      children,
      portal,
      title,
      formatGuru,
      showDetails,
      noBlink = false,
      className,
      style,
    } = this.props;

    const errorToShow: Error | null = caught ?? (show ? (forcedError ?? new Error("Software Failure")) : null);

    if (!errorToShow) {
      return children ?? null;
    }

    // A caught error can be continued from; a forced screen (`show`) only when `onContinue` is set.
    const onContinue =
      (caught !== null || this.props.onContinue !== undefined) && !fallbackRender && fallback === undefined
        ? this.handleContinue
        : undefined;
    // With a portal the full-screen element draws the screen, so `className` and `style` go there.
    const portaled = Boolean(portal);

    let node: ReactNode;

    if (fallbackRender) {
      node = fallbackRender({
        error: errorToShow,
        errorInfo,
        resetErrorBoundary: this.resetErrorBoundary,
      });
    } else if (fallback !== undefined) {
      node = fallback;
    } else {
      node = (
        <DefaultGuru
          error={errorToShow}
          errorInfo={errorInfo}
          title={title}
          formatGuru={formatGuru}
          showDetails={showDetails ?? true}
          noBlink={noBlink}
          className={portaled ? undefined : className}
          style={portaled ? undefined : style}
          portaled={portaled}
          onContinue={onContinue}
        />
      );
    }

    if (portal) {
      return (
        <PortalWrapper target={portal} noBlink={noBlink} className={className} style={style} onContinue={onContinue}>
          {node}
        </PortalWrapper>
      );
    }

    return node;
  }
}

interface DefaultGuruProps {
  error: Error;
  errorInfo: ErrorInfo | null;
  title?: ReactNode;
  formatGuru?: (error: Error) => ReactNode;
  showDetails: boolean;
  noBlink: boolean;
  className?: string;
  style?: CSSProperties;
  portaled: boolean;
  /** Set when a click continues; in a portal the whole screen takes the click. */
  onContinue?: (event: MouseEvent<HTMLElement>) => void;
}

function DefaultGuru({
  error,
  errorInfo,
  title,
  formatGuru,
  showDetails,
  noBlink,
  className,
  style,
  portaled,
  onContinue,
}: DefaultGuruProps) {
  const message = formatGuru ? formatGuru(error) : error.message || error.toString();
  const clickable = onContinue && !portaled;
  const classes = cx(styles.root, noBlink && styles.noBlink, clickable && styles.continuable, className);
  return (
    // Keyboard users continue with the button below, whose click bubbles here.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <div
      role="alert"
      aria-live="assertive"
      className={classes}
      style={style}
      onClick={clickable ? onContinue : undefined}
    >
      <p className={styles.title}>{title ?? DEFAULT_TITLE}</p>
      <p className={styles.message}>
        Guru Meditation: <span className={styles.code}>{message}</span>
      </p>
      {showDetails && errorInfo?.componentStack ? (
        <details className={styles.details}>
          <summary>Component stack</summary>
          <pre>
            <code>{errorInfo.componentStack}</code>
          </pre>
        </details>
      ) : null}
      {onContinue ? (
        <button type="button" className={styles.continue}>
          Continue
        </button>
      ) : null}
    </div>
  );
}

interface PortalWrapperProps {
  target: AmigaPortalTarget;
  noBlink: boolean;
  className?: string;
  style?: CSSProperties;
  onContinue?: (event: MouseEvent<HTMLElement>) => void;
  children: ReactNode;
}

function PortalWrapper({ target, noBlink, className, style, onContinue, children }: PortalWrapperProps) {
  const [container, setContainer] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof document === "undefined") return;

    if (target instanceof HTMLElement) {
      setContainer(target);
      return;
    }

    const id = typeof target === "string" ? target : "amiga-guru";
    let el = document.getElementById(id);
    let created = false;

    if (!el) {
      el = document.createElement("div");
      el.id = id;
      document.body.appendChild(el);
      created = true;
    }

    setContainer(el);

    return () => {
      if (created && el?.parentNode) {
        el.parentNode.removeChild(el);
      }
    };
  }, [target]);

  if (!container) return null;

  const classes = cx(styles.portal, noBlink && styles.noBlink, onContinue && styles.continuable, className);
  return createPortal(
    // Keyboard users continue with the Guru's own button, whose click bubbles here.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div className={classes} style={style} onClick={onContinue}>
      {children}
    </div>,
    container,
  );
}

/**
 * Imperatively trigger an Amiga Guru Meditation from a function component.
 * Returns a callback that re-throws the given error during render so the
 * nearest <AmigaErrorBoundary> can catch it.
 */
export function useAmigaGuru() {
  const [, setState] = useState<unknown>();
  return useCallback((error: unknown) => {
    setState(() => {
      throw error instanceof Error ? error : new Error(String(error));
    });
  }, []);
}
