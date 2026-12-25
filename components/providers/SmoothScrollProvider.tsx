"use client";

import Lenis, { type ScrollToOptions } from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type ScrollTarget = string | number | HTMLElement;

type SmoothScrollContextValue = {
  lenis: Lenis | null;
  scrollTo: (target: ScrollTarget, options?: ScrollToOptions) => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(
  null,
);

const SCROLL_DURATION = 1.5;
const EASE_OUT_EXPO = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

// Check the user's reduced-motion preference.
function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Find an element using an ID, CSS selector, or direct element reference.
function resolveTarget(target: ScrollTarget): HTMLElement | number | null {
  if (typeof target === "number") return target;
  if (target instanceof HTMLElement) return target;

  if (target === "top" || target === "#top") return 0;

  if (target.startsWith("#")) {
    return document.getElementById(decodeURIComponent(target.slice(1)));
  }

  try {
    return document.querySelector<HTMLElement>(target);
  } catch {
    return null;
  }
}

// Use native scrolling when Lenis is unavailable.
function nativeScroll(target: HTMLElement | number) {
  const behavior = prefersReducedMotion() ? "auto" : "smooth";

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior });
  } else {
    target.scrollIntoView({ behavior, block: "start" });
  }
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis.
  useEffect(() => {
    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.055,
      wheelMultiplier: 0.4,
      touchMultiplier: 0.8,
      smoothWheel: true,
      syncTouch: false,
      autoResize: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: false,
    });

    lenisRef.current = instance;

    queueMicrotask(() => {
      if (lenisRef.current === instance) {
        setLenis(instance);
      }
    });

    // Recalculate scroll dimensions after fonts load.
    void document.fonts?.ready.then(() => instance.resize());

    return () => {
      instance.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  // Shared scrolling function.
  const scrollTo = useCallback(
    (target: ScrollTarget, options?: ScrollToOptions) => {
      const element = resolveTarget(target);
      if (element === null) return;

      const instance = lenisRef.current;

      if (instance) {
        instance.scrollTo(element, {
          duration: SCROLL_DURATION,
          easing: EASE_OUT_EXPO,
          ...options,
        });
      } else {
        nativeScroll(element);
      }
    },
    [],
  );

  // Handle anchor links and browser history.
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      if (
        (anchor.target && anchor.target !== "_self") ||
        anchor.hasAttribute("download") ||
        anchor.dataset.noSmoothScroll !== undefined
      ) {
        return;
      }

      const url = new URL(anchor.href);

      // Ignore external links and links to other pages.
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        !url.hash ||
        url.hash === "#"
      ) {
        return;
      }

      const destination = resolveTarget(decodeURIComponent(url.hash.slice(1)));

      if (destination === null) return;

      event.preventDefault();

      if (window.location.hash !== url.hash) {
        window.history.pushState(null, "", url.hash);
      }

      scrollTo(destination);
    };

    const handlePopState = () => {
      const hash = window.location.hash;

      if (hash) {
        scrollTo(decodeURIComponent(hash.slice(1)));
      } else {
        scrollTo(0);
      }
    };

    document.addEventListener("click", handleClick, true);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [scrollTo]);

  const contextValue = useMemo(() => ({ lenis, scrollTo }), [lenis, scrollTo]);

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

// Access Lenis and the shared scrollTo function.
export function useSmoothScroll() {
  const context = useContext(SmoothScrollContext);

  if (!context) {
    throw new Error(
      "useSmoothScroll must be used within a SmoothScrollProvider",
    );
  }

  return context;
}

// Prevent background scrolling when a modal is open.
export function useScrollLock(locked: boolean) {
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    if (!locked) return;

    if (lenis) {
      lenis.stop();
      return () => lenis.start();
    }

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;

    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [lenis, locked]);
}
