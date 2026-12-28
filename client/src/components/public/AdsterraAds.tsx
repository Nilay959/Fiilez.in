import React, { useEffect, useRef, useState } from "react";

const NATIVE_BANNER_SRC = "https://bauval.org/21/dbbb2377f87b9645b3e889be01a10bdc";
const NATIVE_CONTAINER_ID = "container-dbbb2377f87b9645b3e889be01a10bdc";

const DISPLAY_BANNER_KEY = "27ebc8809652e4873d58fc433a995413";
const DISPLAY_BANNER_SRC = `https://bauval.org/22/${DISPLAY_BANNER_KEY}`;

const LEFT_SIDEBAR_KEY = "37347e39350401159c06391a6a93bc22";
const LEFT_SIDEBAR_SRC = `https://bauval.org/22/${LEFT_SIDEBAR_KEY}`;

const RIGHT_SIDEBAR_KEY = "82ccf10531667398b5b2ba52e58ef0db";
const RIGHT_SIDEBAR_SRC = `https://bauval.org/22/${RIGHT_SIDEBAR_KEY}`;

const PUBLIC_DUAL_SIDEBAR_PATHS = new Set([
  "/",
  "/learn",
  "/docs",
  "/about",
  "/faq",
  "/contact",
  "/feedback",
  "/privacy-policy",
  "/terms",
]);

interface VerticalSidebarUnitConfig {
  id: string;
  key: string;
  src: string;
  width: number;
  height: number;
}

// Each vertical placement requires its own independent Adsterra zone ID to avoid duplicate requests.
const LEFT_SIDEBAR_UNITS: VerticalSidebarUnitConfig[] = [
  {
    id: "sidebar-left-160x600",
    key: LEFT_SIDEBAR_KEY,
    src: LEFT_SIDEBAR_SRC,
    width: 160,
    height: 600,
  },
];

const RIGHT_SIDEBAR_UNITS: VerticalSidebarUnitConfig[] = [
  {
    id: "sidebar-right-160x300",
    key: RIGHT_SIDEBAR_KEY,
    src: RIGHT_SIDEBAR_SRC,
    width: 160,
    height: 300,
  },
];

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

// Serialize window.atOptions script initialization so concurrent iframe units never overwrite each other.
let adsterraInitQueue: Promise<void> = Promise.resolve();

function enqueueAdsterraInit(task: () => Promise<void>): void {
  adsterraInitQueue = adsterraInitQueue.then(task, task);
}

export function isAdsterraExcludedPath(pathname: string): boolean {
  const normalized = (pathname || "/").toLowerCase().replace(/\/+$/, "") || "/";
  return (
    normalized === "/login" ||
    normalized === "/register" ||
    normalized.startsWith("/app") ||
    normalized === "/account" ||
    normalized.startsWith("/admin")
  );
}

export function isDualSidebarPublicRoute(pathname: string): boolean {
  const normalized = (pathname || "/").toLowerCase().replace(/\/+$/, "") || "/";
  if (PUBLIC_DUAL_SIDEBAR_PATHS.has(normalized)) return true;
  if (/^\/learn\/[a-z0-9-]+$/i.test(normalized)) return true;
  return false;
}

function useMediaMatch(query: string): boolean | null {
  const [matches, setMatches] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);

  return matches;
}

interface AdUnitProps {
  routeKey: string;
  className?: string;
}

/**
 * Preserved Adsterra Native Banner unit (not rendered simultaneously with dual sidebars).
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
 * Preserved Adsterra 728x90 Display Banner unit (not rendered simultaneously with dual sidebars).
 */
export function AdsterraDisplayBanner({ routeKey, className = "" }: AdUnitProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDesktop = useMediaMatch("(min-width: 768px)");
  const [adFailed, setAdFailed] = useState(false);

  useEffect(() => {
    if (!isDesktop || typeof window === "undefined" || typeof document === "undefined") {
      return;
    }
    if (!isDualSidebarPublicRoute(window.location.pathname)) return;
    const containerEl = containerRef.current;
    if (!containerEl) return;

    setAdFailed(false);
    let cancelled = false;
    let activeScript: HTMLScriptElement | null = null;

    enqueueAdsterraInit(
      () =>
        new Promise<void>((resolve) => {
          if (
            cancelled ||
            !containerEl.isConnected ||
            !isDualSidebarPublicRoute(window.location.pathname)
          ) {
            resolve();
            return;
          }

          document
            .querySelectorAll('script[data-adsterra-unit="display-728x90"]')
            .forEach((node) => node.remove());
          containerEl.innerHTML = "";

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
          activeScript = script;

          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            window.clearTimeout(timer);
            resolve();
          };

          const timer = window.setTimeout(finish, 2500);
          script.onload = finish;
          script.onerror = () => {
            if (!cancelled) setAdFailed(true);
            finish();
          };

          try {
            containerEl.appendChild(script);
          } catch {
            if (!cancelled) setAdFailed(true);
            finish();
          }
        })
    );

    return () => {
      cancelled = true;
      if (activeScript) activeScript.remove();
      containerEl.innerHTML = "";
    };
  }, [isDesktop, routeKey]);

  if (!isDesktop || adFailed) return null;

  return (
    <aside
      className={`fs-adsterra-slot fs-adsterra-display ${className}`.trim()}
      aria-label="Advertisement"
    >
      <span className="fs-adsterra-label">ADVERTISEMENT</span>
      <div ref={containerRef} className="fs-adsterra-display-frame" />
    </aside>
  );
}

interface SidebarUnitProps {
  adKey: string;
  scriptSrc: string;
  width: number;
  height: number;
  unitId: string;
  routeKey: string;
}

function AdsterraSidebarUnit({
  adKey,
  scriptSrc,
  width,
  height,
  unitId,
  routeKey,
}: SidebarUnitProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [adFailed, setAdFailed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    if (!isDualSidebarPublicRoute(window.location.pathname)) return;
    const frameEl = frameRef.current;
    if (!frameEl) return;

    setAdFailed(false);
    let cancelled = false;
    let activeScript: HTMLScriptElement | null = null;

    enqueueAdsterraInit(
      () =>
        new Promise<void>((resolve) => {
          if (cancelled || !frameEl.isConnected || !isDualSidebarPublicRoute(window.location.pathname)) {
            resolve();
            return;
          }

          document
            .querySelectorAll(`script[data-adsterra-unit="${unitId}"]`)
            .forEach((node) => node.remove());
          frameEl.innerHTML = "";

          window.atOptions = {
            key: adKey,
            format: "iframe",
            height,
            width,
            params: {},
          };

          const script = document.createElement("script");
          script.src = scriptSrc;
          script.setAttribute("data-cfasync", "false");
          script.setAttribute("data-adsterra-unit", unitId);
          activeScript = script;

          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            window.clearTimeout(timer);
            resolve();
          };

          const timer = window.setTimeout(finish, 2500);
          script.onload = finish;
          script.onerror = () => {
            if (!cancelled) setAdFailed(true);
            finish();
          };

          try {
            frameEl.appendChild(script);
          } catch {
            if (!cancelled) setAdFailed(true);
            finish();
          }
        })
    );

    return () => {
      cancelled = true;
      if (activeScript) activeScript.remove();
      frameEl.innerHTML = "";
    };
  }, [adKey, scriptSrc, width, height, unitId, routeKey]);

  if (adFailed) return null;

  return (
    <div className="fs-dual-ad-card">
      <span className="fs-adsterra-label">ADVERTISEMENT</span>
      <div
        ref={frameRef}
        className={`fs-dual-ad-frame is-${width}x${height}`}
      />
    </div>
  );
}

interface AdsterraDualSidebarLayoutProps {
  routePath: string;
  children: React.ReactNode;
}

/**
 * Centralized dual-sidebar layout for eligible public pages on wide desktop (>= 1200px).
 * Left: 160x600 | Center: main page content | Right: 160x300.
 * Hidden below 1200px and never rendered on /login, /register, or authenticated workspace routes.
 */
export function AdsterraDualSidebarLayout({
  routePath,
  children,
}: AdsterraDualSidebarLayoutProps) {
  const isWideDesktop = useMediaMatch("(min-width: 1200px)");
  const isEligible = isDualSidebarPublicRoute(routePath);

  if (!isEligible || isWideDesktop !== true) {
    return <>{children}</>;
  }

  return (
    <div className="fs-dual-ad-shell">
      <aside className="fs-dual-ad-rail is-left" aria-label="Advertisement">
        {LEFT_SIDEBAR_UNITS.map((unit) => (
          <AdsterraSidebarUnit
            key={unit.id}
            adKey={unit.key}
            scriptSrc={unit.src}
            width={unit.width}
            height={unit.height}
            unitId={unit.id}
            routeKey="public-dual-shell"
          />
        ))}
      </aside>

      <div className="fs-dual-ad-center">{children}</div>

      <aside className="fs-dual-ad-rail is-right" aria-label="Advertisement">
        {RIGHT_SIDEBAR_UNITS.map((unit) => (
          <AdsterraSidebarUnit
            key={unit.id}
            adKey={unit.key}
            scriptSrc={unit.src}
            width={unit.width}
            height={unit.height}
            unitId={unit.id}
            routeKey="public-dual-shell"
          />
        ))}
      </aside>
    </div>
  );
}
