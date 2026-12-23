"use client";

import {
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type MouseEvent,
  type MouseEventHandler,
  type PointerEvent,
  type PointerEventHandler,
  type ReactNode,
} from "react";

/**
 * Public CSS variables for customizing the button.
 * Values can be overridden through the `style` prop.
 */
type SwapButtonVariables = {
  "--swap-btn-height"?: string;
  "--swap-btn-radius"?: string;
  "--swap-btn-font-size"?: string;
  "--swap-btn-letter-spacing"?: string;
  "--swap-btn-icon-size"?: string;

  "--swap-btn-move-duration"?: string;
  "--swap-btn-fill-duration"?: string;
  "--swap-btn-color-duration"?: string;
  "--swap-btn-press-duration"?: string;
  "--swap-btn-easing"?: string;
  "--swap-btn-press-easing"?: string;

  "--swap-btn-accent"?: string;
  "--swap-btn-text"?: string;
  "--swap-btn-text-hover"?: string;
  "--swap-btn-border"?: string;
  "--swap-btn-border-hover"?: string;

  "--swap-btn-icon-bg"?: string;
  "--swap-btn-icon-color"?: string;
  "--swap-btn-icon-bg-hover"?: string;
  "--swap-btn-icon-color-hover"?: string;

  "--swap-btn-glow"?: string;
  "--swap-btn-ripple"?: string;
  "--swap-btn-press-scale"?: string;

  "--swap-btn-focus-ring"?: string;
  "--swap-btn-focus-offset"?: string;

  /* Internal derived values, kept out of the public docs. */
  "--swap-btn-travel"?: string;
  "--swap-btn-shift"?: string;
};

export type SwapButtonStyle = CSSProperties & SwapButtonVariables;

type SharedProps = {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  style?: SwapButtonStyle;
};

type SwapButtonAsButton = SharedProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "children" | "className" | "style" | "type"
  > & {
    href?: never;
    type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  };

type SwapButtonAsLink = SharedProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    "children" | "className" | "style"
  > & {
    href: string;
    type?: never;
  };

export type SwapButtonProps = SwapButtonAsButton | SwapButtonAsLink;

type Ripple = {
  id: number;
  x: number;
  y: number;
  size: number;
};

const defaultStyles: SwapButtonStyle = {
  "--swap-btn-height": "52px",
  "--swap-btn-radius": "999px",
  "--swap-btn-font-size": "11px",
  "--swap-btn-letter-spacing": "2.5px",
  "--swap-btn-icon-size": "28px",

  "--swap-btn-move-duration": "var(--dur-move, 0.55s)",
  "--swap-btn-fill-duration": "var(--dur-fill, 0.50s)",
  "--swap-btn-color-duration": "var(--dur-color, 0.35s)",
  "--swap-btn-press-duration": "var(--dur-press, 0.14s)",
  "--swap-btn-easing": "var(--ease-swap, cubic-bezier(0.76, 0, 0.24, 1))",
  "--swap-btn-press-easing":
    "var(--ease-press, cubic-bezier(0.34, 1.56, 0.64, 1))",

  "--swap-btn-accent": "var(--color-accent-red, #FF4D36)",
  "--swap-btn-text": "var(--color-primary-black, #0B0B0B)",
  "--swap-btn-text-hover": "#FFFFFF",
  "--swap-btn-border": "var(--color-primary-black, #0B0B0B)",
  "--swap-btn-border-hover": "var(--swap-btn-accent)",

  "--swap-btn-icon-bg": "var(--swap-btn-accent)",
  "--swap-btn-icon-color": "#FFFFFF",
  "--swap-btn-icon-bg-hover": "#FFFFFF",
  "--swap-btn-icon-color-hover": "var(--swap-btn-accent)",

  "--swap-btn-glow": "color-mix(in srgb, var(--swap-btn-accent) 30%, transparent)",
  "--swap-btn-ripple": "color-mix(in srgb, #FFFFFF 45%, transparent)",
  "--swap-btn-press-scale": "0.96",

  "--swap-btn-focus-ring": "var(--foreground, var(--swap-btn-accent))",
  "--swap-btn-focus-offset": "3px",

  "--swap-btn-travel": "calc(var(--swap-btn-icon-size) + 12px)",
  "--swap-btn-shift": "calc((var(--swap-btn-icon-size) + 12px) * -1)",
};

/**
 * Main button styling.
 *
 * Hover / keyboard focus: accent fill wipes in and label + icon swap places.
 * Active / press: button compresses slightly, border + glow react, icon badge
 * gets a small springy kick, and a ripple expands from the press point.
 */
const buttonClasses = [
  "group relative isolate inline-flex",
  "h-[var(--swap-btn-height)]",
  "items-center justify-start",
  "overflow-hidden",
  "rounded-[var(--swap-btn-radius)]",
  "border border-[color:var(--swap-btn-border)]",
  "bg-transparent",
  "pl-[calc(var(--swap-btn-icon-size)_+_28px)] pr-4",
  "cursor-pointer touch-manipulation select-none [-webkit-tap-highlight-color:transparent]",

  "font-mono font-semibold uppercase leading-none",
  "text-[length:var(--swap-btn-font-size)]",
  "tracking-[var(--swap-btn-letter-spacing)]",
  "text-[color:var(--swap-btn-text)]",

  "transition-[scale,color,border-color,box-shadow]",
  "duration-[var(--swap-btn-color-duration)]",
  "ease-[var(--swap-btn-easing)]",

  "hover:border-[color:var(--swap-btn-border-hover)]",
  "focus-visible:border-[color:var(--swap-btn-border-hover)]",
  "active:border-[color:var(--swap-btn-border-hover)]",

  "hover:text-[color:var(--swap-btn-text-hover)]",
  "focus-visible:text-[color:var(--swap-btn-text-hover)]",
  "active:text-[color:var(--swap-btn-text-hover)]",

  "hover:shadow-[0_10px_28px_-12px_var(--swap-btn-glow)]",
  "focus-visible:shadow-[0_10px_28px_-12px_var(--swap-btn-glow)]",

  "active:scale-[var(--swap-btn-press-scale)]",
  "active:shadow-[0_2px_12px_-6px_var(--swap-btn-glow)]",
  "active:duration-[var(--swap-btn-press-duration)]",
  "active:ease-[var(--swap-btn-press-easing)]",

  "focus-visible:outline-2",
  "focus-visible:outline-offset-[var(--swap-btn-focus-offset)]",
  "focus-visible:outline-[color:var(--swap-btn-focus-ring)]",

  "disabled:pointer-events-none disabled:opacity-50",
  "aria-disabled:pointer-events-none aria-disabled:opacity-50",

  // Accent wipe
  "before:absolute before:inset-0 before:z-0",
  "before:origin-left before:scale-x-0",
  "before:bg-[var(--swap-btn-accent)]",
  "before:content-['']",
  "before:transition-transform",
  "before:duration-[var(--swap-btn-fill-duration)]",
  "before:ease-[var(--swap-btn-easing)]",

  "hover:before:scale-x-100",
  "focus-visible:before:scale-x-100",
  "active:before:scale-x-100",
].join(" ");

/**
 * Label movement:
 * Default: translateX(0)
 * Hover:   translateX(-(icon size + 12px))
 *
 * Driven by `--swap-btn-shift` so it stays in sync with the icon size.
 */
const labelClasses = [
  "relative z-10 inline-block",
  "translate-x-0",
  "transition-transform",
  "duration-[var(--swap-btn-move-duration)]",
  "ease-[var(--swap-btn-easing)]",
  "group-hover:translate-x-[var(--swap-btn-shift)]",
  "group-focus-visible:translate-x-[var(--swap-btn-shift)]",
  "group-active:translate-x-[var(--swap-btn-shift)]",
].join(" ");

/**
 * Icon container slides from the left edge to the right edge on hover.
 * The left offset is derived from `--swap-btn-icon-size`.
 */
const iconPositionClasses = [
  "pointer-events-none absolute left-3 top-1/2 z-10",
  "h-[var(--swap-btn-icon-size)] w-[var(--swap-btn-icon-size)]",
  "-translate-y-1/2",
  "transition-[left,scale]",
  "duration-[var(--swap-btn-move-duration)]",
  "ease-[var(--swap-btn-easing)]",
  "group-hover:left-[calc(100%_-_var(--swap-btn-icon-size)_-_12px)]",
  "group-focus-visible:left-[calc(100%_-_var(--swap-btn-icon-size)_-_12px)]",
  "group-active:left-[calc(100%_-_var(--swap-btn-icon-size)_-_12px)]",
  "group-active:scale-90",
  "group-active:duration-[var(--swap-btn-press-duration)]",
].join(" ");

const iconBadgeClasses = [
  "grid h-full w-full place-items-center",
  "rounded-full",

  "bg-[var(--swap-btn-icon-bg)]",
  "text-[color:var(--swap-btn-icon-color)]",

  "transition-[background-color,color,scale,rotate]",
  "duration-[var(--swap-btn-color-duration)]",
  "ease-[var(--swap-btn-easing)]",

  "group-hover:bg-[var(--swap-btn-icon-bg-hover)]",
  "group-hover:text-[color:var(--swap-btn-icon-color-hover)]",

  "group-focus-visible:bg-[var(--swap-btn-icon-bg-hover)]",
  "group-focus-visible:text-[color:var(--swap-btn-icon-color-hover)]",

  "group-active:bg-[var(--swap-btn-icon-bg-hover)]",
  "group-active:text-[color:var(--swap-btn-icon-color-hover)]",
  "group-active:rotate-[-8deg]",
  "group-active:duration-[var(--swap-btn-press-duration)]",

  "[&>svg]:h-3.5 [&>svg]:w-3.5",
  "[&>svg]:shrink-0",
].join(" ");

const rippleClasses = [
  "pointer-events-none absolute z-[1] rounded-full",
  "animate-[swap-btn-ripple_600ms_cubic-bezier(0.22,1,0.36,1)_forwards]",
  "motion-reduce:hidden",
].join(" ");

function DefaultArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-3.5 w-3.5"
    >
      <path
        d="M5 12H19M13 6L19 12L13 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function isElementDisabled(element: HTMLElement) {
  return (
    element.hasAttribute("disabled") ||
    element.getAttribute("aria-disabled") === "true"
  );
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

type InternalProps = SharedProps & {
  href?: string;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  onClick?: MouseEventHandler<HTMLElement>;
  onPointerDown?: PointerEventHandler<HTMLElement>;
  [key: string]: unknown;
};

export function SlideSwapButton(props: SwapButtonProps) {
  const {
    children,
    icon,
    className,
    style,
    href,
    type,
    onClick,
    onPointerDown,
    ...nativeProps
  } = props as unknown as InternalProps;

  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextRippleId = useRef(0);

  const spawnRipple = (
    element: HTMLElement,
    clientX?: number,
    clientY?: number,
  ) => {
    if (prefersReducedMotion()) return;

    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.2;
    const x = clientX === undefined ? rect.width / 2 : clientX - rect.left;
    const y = clientY === undefined ? rect.height / 2 : clientY - rect.top;
    const id = nextRippleId.current++;

    setRipples((previous) => [...previous.slice(-3), { id, x, y, size }]);

    window.setTimeout(() => {
      setRipples((previous) => previous.filter((ripple) => ripple.id !== id));
    }, 650);
  };

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    onPointerDown?.(event);

    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (isElementDisabled(event.currentTarget)) return;

    spawnRipple(event.currentTarget, event.clientX, event.clientY);
  };

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    // Keyboard activation (Enter / Space) reports detail === 0.
    if (event.detail === 0 && !isElementDisabled(event.currentTarget)) {
      spawnRipple(event.currentTarget);
    }

    onClick?.(event);
  };

  // Merge defaults with custom design tokens.
  const mergedStyle: SwapButtonStyle = {
    ...defaultStyles,
    ...style,
  };

  const rippleLayer = ripples.map((ripple) => (
    <span
      key={ripple.id}
      aria-hidden="true"
      className={rippleClasses}
      style={{
        left: ripple.x,
        top: ripple.y,
        width: ripple.size,
        height: ripple.size,
        backgroundColor: "var(--swap-btn-ripple)",
      }}
    />
  ));

  // Shared visual content.
  const content = (
    <>
      {rippleLayer}

      <span className={labelClasses}>{children}</span>

      <span aria-hidden="true" className={iconPositionClasses}>
        <span className={iconBadgeClasses}>{icon ?? <DefaultArrowIcon />}</span>
      </span>
    </>
  );

  const combinedClasses = [buttonClasses, className].filter(Boolean).join(" ");

  // Render an anchor whenever href is supplied.
  if (typeof href === "string") {
    return (
      <a
        {...(nativeProps as AnchorHTMLAttributes<HTMLAnchorElement>)}
        href={href}
        className={combinedClasses}
        style={mergedStyle}
        onClick={handleClick}
        onPointerDown={handlePointerDown}
      >
        {content}
      </a>
    );
  }

  // Otherwise render a native button.
  return (
    <button
      {...(nativeProps as ButtonHTMLAttributes<HTMLButtonElement>)}
      type={type ?? "button"}
      className={combinedClasses}
      style={mergedStyle}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
    >
      {content}
    </button>
  );
}

export default SlideSwapButton;
