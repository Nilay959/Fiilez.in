import React, { useEffect, useRef, useState } from "react";

const NATIVE_BANNER_SRC = "https://bauval.org/21/dbbb2377f87b9645b3e889be01a10bdc";
const NATIVE_CONTAINER_ID = "container-dbbb2377f87b9645b3e889be01a10bdc";

const DISPLAY_BANNER_KEY = "27ebc8809652e4873d58fc433a995413";
const DISPLAY_BANNER_SRC = `https://bauval.org/22/${DISPLAY_BANNER_KEY}`;

declare global {
  interface Window {
    atOptions?: {
      key: string;
      format: string;
      height: number;
      width: number;
      params: Record<string, unknown>;
    };
  }
}

export function isAdsterraExcludedPath(pathname: string): boolean {
  const normalized = (pathname || "/").toLowerCase().replace(/\/+$/, "") || "/";
  return normalized === "/login" || normalized === "/register";
}

function useIsDesktopViewport(): boolean | null {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

interface AdUnitProps {
  routeKey: string;
  className?: string;
}

/**
 * Adsterra Native Banner — placed naturally inside article content or as a responsive
 * mobile/compact placement on eligible routes. Cleans up script & DOM on unmount.
 */
export function AdsterraNativeBanner({ routeKey, className = "" }: AdUnitProps) {
  const slotRef = useRef<HTMLDivElement | null>(null);
  const [adFailed, setAdFailed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    if (isAdsterraExcludedPath(window.location.pathname)) return;
    const slotEl = slotRef.current;
    if (!slotEl) return;

    setAdFailed(false);

    document
      .querySelectorAll('script[data-adsterra-unit="native"]')
      .forEach((node) => node.remove());

    const container = slotEl.querySelector(`#${NATIVE_CONTAINER_ID}`);
    if (container) {
      container.innerHTML = "";
    }

    let cancelled = false;
    const script = document.createElement("script");
    script.async = true;
    script.src = NATIVE_BANNER_SRC;
    script.setAttribute("data-cfasync", "false");
    script.setAttribute("data-adsterra-unit", "native");
    script.onerror = () => {
      if (!cancelled) setAdFailed(true);
    };

    try {
      slotEl.appendChild(script);
    } catch {
      setAdFailed(true);
    }

    return () => {
      cancelled = true;
      script.remove();
      if (container) {
        container.innerHTML = "";
      }
    };
  }, [routeKey]);

  if (adFailed) return null;

  return (
    <aside
      className={`fs-adsterra-slot fs-adsterra-native ${className}`.trim()}
      aria-label="Sponsored content"
      ref={slotRef}
    >
      <span className="fs-adsterra-label">Advertisement</span>
      <div id={NATIVE_CONTAINER_ID} className="fs-adsterra-native-container" />
    </aside>
  );
}

/**
 * Adsterra 728x90 Display Banner — shown only on desktop viewports (>= 768px)
 * and hidden on smaller screens to prevent horizontal overflow.
 */
export function AdsterraDisplayBanner({ routeKey, className = "" }: AdUnitProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDesktop = useIsDesktopViewport();
  const [adFailed, setAdFailed] = useState(false);

  useEffect(() => {
    if (!isDesktop || typeof window === "undefined" || typeof document === "undefined") {
      return;
    }
    if (isAdsterraExcludedPath(window.location.pathname)) return;
    const containerEl = containerRef.current;
    if (!containerEl) return;

    setAdFailed(false);

    document
      .querySelectorAll('script[data-adsterra-unit="display-728x90"]')
      .forEach((node) => node.remove());
    containerEl.innerHTML = "";

    let cancelled = false;

    window.atOptions = {
      key: DISPLAY_BANNER_KEY,
      format: "iframe",
      height: 90,
      width: 728,
      params: {},
    };

    const script = document.createElement("script");
    script.src = DISPLAY_BANNER_SRC;
    script.setAttribute("data-cfasync", "false");
    script.setAttribute("data-adsterra-unit", "display-728x90");
    script.onerror = () => {
      if (!cancelled) setAdFailed(true);
    };

    try {
      containerEl.appendChild(script);
    } catch {
      setAdFailed(true);
    }

    return () => {
      cancelled = true;
      script.remove();
      containerEl.innerHTML = "";
    };
  }, [isDesktop, routeKey]);

  if (!isDesktop || adFailed) return null;

  return (
    <aside
      className={`fs-adsterra-slot fs-adsterra-display ${className}`.trim()}
      aria-label="Advertisement"
    >
      <span className="fs-adsterra-label">Advertisement</span>
      <div ref={containerRef} className="fs-adsterra-display-frame" />
    </aside>
  );
}

interface AdsterraRoutePlacementProps {
  routePath: string;
  variant?: "public" | "workspace" | "page" | "preview";
}

/**
 * Centralized, non-intrusive route ad placement used across public and authenticated pages.
 * Renders 728x90 Display Banner on desktop (>= 768px) and responsive Native Banner on mobile (< 768px),
 * ensuring zero duplicate units per page and complete exclusion on /login and /register.
 */
export function AdsterraRoutePlacement({
  routePath,
  variant = "page",
}: AdsterraRoutePlacementProps) {
  const isDesktop = useIsDesktopViewport();

  if (isAdsterraExcludedPath(routePath) || isDesktop === null) {
    return null;
  }

  const slotClass =
    variant === "workspace"
      ? "fs-adsterra-route-wrap is-workspace"
      : variant === "preview"
      ? "fs-adsterra-route-wrap is-preview"
      : variant === "public"
      ? "fs-adsterra-route-wrap is-public"
      : "fs-adsterra-route-wrap";

  return (
    <div className={slotClass}>
      {isDesktop ? (
        <AdsterraDisplayBanner routeKey={`route-display-${routePath}`} />
      ) : (
        <AdsterraNativeBanner routeKey={`route-native-${routePath}`} />
      )}
    </div>
  );
}
