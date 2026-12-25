"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  PointerEvent,
} from "react";

type ButtonStyle = CSSProperties & {
  [key: `--swap-${string}`]: string | number | undefined;
};

type SharedProps = {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  style?: ButtonStyle;
};

type Props =
  | (SharedProps &
      Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "style"> & {
        href?: never;
      })
  | (SharedProps &
      Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "style"> & {
        href: string;
      });

type Ripple = {
  id: number;
  x: number;
  y: number;
  size: number;
};

const styles: ButtonStyle = {
  "--swap-height": "52px",
  "--swap-radius": "999px",
  "--swap-icon-size": "28px",
  "--swap-accent": "var(--brand-blue, #289ad0)",
  "--swap-text": "var(--color-primary-black, #0b0b0b)",
  "--swap-text-hover": "#fff",
  "--swap-duration": "550ms",
  "--swap-easing": "cubic-bezier(0.76, 0, 0.24, 1)",
};

const baseClasses = `
  group relative isolate inline-flex h-[var(--swap-height)]
  items-center justify-start overflow-hidden
  rounded-[var(--swap-radius)] border border-[var(--swap-text)]
  bg-transparent pl-[calc(var(--swap-icon-size)+28px)] pr-4
  font-mono text-[11px] font-semibold uppercase
  tracking-[2.5px] text-[var(--swap-text)]
  transition-all duration-300
  hover:border-[var(--swap-accent)]
  hover:text-[var(--swap-text-hover)]
  hover:shadow-[0_10px_28px_-12px_var(--swap-accent)]
  active:scale-[0.96]
  focus-visible:outline-2 focus-visible:outline-offset-3
  focus-visible:outline-[var(--swap-accent)]
  disabled:pointer-events-none disabled:opacity-50
  aria-disabled:pointer-events-none aria-disabled:opacity-50
  before:absolute before:inset-0 before:-z-0
  before:origin-left before:scale-x-0
  before:bg-[var(--swap-accent)] before:content-['']
  before:transition-transform
  before:duration-500
  before:ease-[var(--swap-easing)]
  hover:before:scale-x-100
  focus-visible:before:scale-x-100
  active:before:scale-x-100
`;

export function SlideSwapButton(props: Props) {
  const { children, icon, className = "", style, href, ...nativeProps } = props;

  const [ripples, setRipples] = useState<Ripple[]>([]);

  function createRipple(event: PointerEvent<HTMLElement>) {
    const element = event.currentTarget;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      ("disabled" in element && element.disabled) ||
      element.getAttribute("aria-disabled") === "true" ||
      (event.pointerType === "mouse" && event.button !== 0)
    ) {
      return;
    }

    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.2;
    const id = Date.now() + Math.random();

    setRipples((previous) => [
      ...previous.slice(-2),
      {
        id,
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        size,
      },
    ]);

    window.setTimeout(() => {
      setRipples((previous) => previous.filter((ripple) => ripple.id !== id));
    }, 650);
  }

  function handleClick(event: MouseEvent<HTMLElement>) {
    if (
      event.detail === 0 &&
      !("disabled" in event.currentTarget && event.currentTarget.disabled)
    ) {
      const rect = event.currentTarget.getBoundingClientRect();
      const id = Date.now() + Math.random();
      const size = Math.max(rect.width, rect.height) * 2.2;

      setRipples((previous) => [
        ...previous.slice(-2),
        {
          id,
          x: rect.width / 2,
          y: rect.height / 2,
          size,
        },
      ]);

      window.setTimeout(() => {
        setRipples((previous) => previous.filter((ripple) => ripple.id !== id));
      }, 650);
    }
  }

  const buttonStyle = { ...styles, ...style };

  const content = (
    <>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="pointer-events-none absolute z-[1] animate-[swap-ripple_600ms_cubic-bezier(0.22,1,0.36,1)_forwards] rounded-full motion-reduce:hidden"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
            background: "rgba(255,255,255,0.45)",
          }}
        />
      ))}

      <span className="relative z-10 inline-block transition-transform duration-[var(--swap-duration)] ease-[var(--swap-easing)] group-hover:-translate-x-[calc(var(--swap-icon-size)+12px)] group-focus-visible:-translate-x-[calc(var(--swap-icon-size)+12px)] group-active:-translate-x-[calc(var(--swap-icon-size)+12px)]">
        {children}
      </span>

      <span className="pointer-events-none absolute left-3 top-1/2 z-10 grid -translate-y-1/2 place-items-center transition-[left,scale] duration-[var(--swap-duration)] ease-[var(--swap-easing)] group-hover:left-[calc(100%-var(--swap-icon-size)-12px)] group-focus-visible:left-[calc(100%-var(--swap-icon-size)-12px)] group-active:left-[calc(100%-var(--swap-icon-size)-12px)]">
        <span className="grid h-[var(--swap-icon-size)] w-[var(--swap-icon-size)] place-items-center rounded-full bg-[var(--swap-accent)] text-white transition-colors group-hover:bg-white group-hover:text-[var(--swap-accent)] group-focus-visible:bg-white group-focus-visible:text-[var(--swap-accent)] [&>svg]:h-3.5 [&>svg]:w-3.5">
          {icon ?? (
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 12H19M13 6L19 12L13 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
      </span>
    </>
  );

  const commonProps = {
    className: `${baseClasses} ${className}`,
    style: buttonStyle,
    onPointerDown: createRipple,
    onClick: (event: MouseEvent<HTMLElement>) => {
      handleClick(event);
      (
        nativeProps as { onClick?: (event: MouseEvent<HTMLElement>) => void }
      ).onClick?.(event);
    },
  };

  return href ? (
    <a
      {...(nativeProps as AnchorHTMLAttributes<HTMLAnchorElement>)}
      {...commonProps}
      href={href}
    >
      {content}
    </a>
  ) : (
    <button
      {...(nativeProps as ButtonHTMLAttributes<HTMLButtonElement>)}
      {...commonProps}
      type={
        (nativeProps as ButtonHTMLAttributes<HTMLButtonElement>).type ??
        "button"
      }
    >
      {content}
    </button>
  );
}

export default SlideSwapButton;
