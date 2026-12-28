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

interface AdUnitProps {
  routeKey: string;
}

/**
 * Adsterra Native Banner — placed naturally inside public Learning Centre articles.
 * Cleans up its injected script and container on unmount so private/other routes stay clean.
 */
export function AdsterraNativeBanner({ routeKey }: AdUnitProps) {
  const slotRef = useRef<HTMLDivElement | null>(null);
  const [adFailed, setAdFailed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    const slotEl = slotRef.current;
    if (!slotEl) return;

    setAdFailed(false);

    // Ensure no stale duplicate native script exists before injecting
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
      className="fs-adsterra-slot fs-adsterra-native"
      aria-label="Sponsored content"
      ref={slotRef}
    >
      <span className="fs-adsterra-label">Advertisement</span>
      <div id={NATIVE_CONTAINER_ID} className="fs-adsterra-native-container" />
    </aside>
  );
}

/**
 * Adsterra 728x90 Display Banner — shown only on desktop public Learning Centre pages
 * (>= 768px) and hidden on smaller screens to prevent horizontal overflow.
 */
export function AdsterraDisplayBanner({ routeKey }: AdUnitProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [adFailed, setAdFailed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isDesktop || typeof window === "undefined" || typeof document === "undefined") {
      return;
    }
    const containerEl = containerRef.current;
    if (!containerEl) return;

    setAdFailed(false);

    // Ensure no duplicate display script exists before injecting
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
      className="fs-adsterra-slot fs-adsterra-display"
      aria-label="Advertisement"
    >
      <span className="fs-adsterra-label">Advertisement</span>
      <div ref={containerRef} className="fs-adsterra-display-frame" />
    </aside>
  );
}
