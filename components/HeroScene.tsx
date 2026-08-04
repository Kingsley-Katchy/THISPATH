"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

// The Spline runtime is a WebGL engine and ships ~1.9MB of JavaScript. It is
// code-split here so it never blocks first paint, and — see shouldRenderScene
// below — it is not downloaded at all on devices that would struggle with it.
const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => null,
});

/**
 * Decides whether this device should get the 3D scene at all.
 *
 * Downloading ~1.9MB and running a WebGL loop is the single most expensive
 * thing on the landing page, and it is pure decoration — so anything that
 * signals a constrained device, a metered connection, or a stated preference
 * for less motion opts out entirely and gets the CSS fallback instead. This is
 * cheaper than any amount of tuning: the bundle is never fetched.
 */
function shouldRenderScene(): boolean {
  if (typeof window === "undefined") return false;

  // An explicit user preference outranks every capability signal.
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;

  const conn = (navigator as any).connection;
  if (conn?.saveData) return false;

  // Only the genuinely unusable tiers. effectiveType is a rolling estimate and
  // misreports badly — this machine reports "3g" on localhost — so excluding
  // "3g" would strip the scene from plenty of capable visitors.
  if (conn?.effectiveType && /^(slow-2g|2g)$/.test(conn.effectiveType)) return false;

  // Rough proxies for "this GPU/CPU will drop frames". Thresholds are set at
  // genuinely low-end hardware, not merely modest: 4-core / 4GB machines run
  // this scene smoothly. Both are undefined on Safari, which is treated as
  // capable rather than punished for not telling us.
  const memory = (navigator as any).deviceMemory;
  if (typeof memory === "number" && memory > 0 && memory <= 2) return false;

  const cores = navigator.hardwareConcurrency;
  if (typeof cores === "number" && cores > 0 && cores <= 2) return false;

  // No WebGL means the canvas would render nothing at all.
  try {
    const probe = document.createElement("canvas");
    if (!probe.getContext("webgl2") && !probe.getContext("webgl")) return false;
  } catch {
    return false;
  }

  return true;
}

/**
 * Interactive 3D scene behind the hero. The scene file is self-hosted in
 * /public so the site doesn't depend on Spline's CDN at runtime.
 *
 * Two things are corrected at load time rather than in the source .splinecode,
 * so the same asset can be re-exported from Spline without redoing them:
 *
 *  - The scene ships its own headline text baked into the 3D. It collided with
 *    the site's real <h1> and made both unreadable, so those objects are hidden
 *    and the DOM owns all copy.
 *  - The scene's saved camera is zoomed so far in that the card fills the whole
 *    viewport and never reads as an object. Zooming out frames the card as a
 *    centrepiece; mobile pulls back further because the stage is much shorter.
 */
export default function HeroScene() {
  const [enabled, setEnabled] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const appRef = useRef<any>(null);
  const hostRef = useRef<HTMLDivElement>(null);

  // Gate first, then wait for the browser to go idle. Even on a capable device
  // the hero copy and Supabase session work should finish before a decorative
  // 1.9MB download starts competing for bandwidth and main-thread time.
  useEffect(() => {
    if (!shouldRenderScene()) return;

    const start = () => setEnabled(true);
    const idle = (window as any).requestIdleCallback;
    if (typeof idle === "function") {
      const handle = idle(start, { timeout: 2500 });
      return () => (window as any).cancelIdleCallback?.(handle);
    }
    const timer = setTimeout(start, 400);
    return () => clearTimeout(timer);
  }, []);

  // Spline's onLoad is the reliable signal, but if the runtime ever fails to
  // invoke it the scene would render permanently at opacity:0 — visible in the
  // DOM, invisible on screen. This guarantees it always reveals.
  useEffect(() => {
    if (!enabled) return;
    const timer = setTimeout(() => setLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, [enabled]);

  // A WebGL loop that keeps running while the visitor reads the rest of the
  // page burns battery and steals frames from scrolling, so the scene is
  // stopped whenever it is off-screen or the tab is hidden.
  useEffect(() => {
    if (!enabled) return;

    const setRunning = (run: boolean) => {
      const app = appRef.current;
      if (!app) return;
      try {
        if (run) app.play?.();
        else app.stop?.();
      } catch {
        // Older runtimes may not expose these; the scene simply keeps running.
      }
    };

    const onVisibility = () => setRunning(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    let observer: IntersectionObserver | undefined;
    if (hostRef.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => setRunning(entry.isIntersecting && !document.hidden),
        { threshold: 0.05 }
      );
      observer.observe(hostRef.current);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, [enabled]);

  // Free the GPU context and geometry on unmount rather than leaving it for GC.
  useEffect(
    () => () => {
      try {
        appRef.current?.dispose?.();
      } catch {
        /* nothing useful to do */
      }
    },
    []
  );

  const configureScene = (app: any) => {
    appRef.current = app;
    try {
      for (const obj of app.getAllObjects()) {
        if (obj.name === "Text") obj.visible = false;
      }
      app.setZoom(window.innerWidth < 768 ? 0.3 : 0.6);
    } catch {
      // A Spline API change shouldn't blank the hero — worst case the scene
      // renders with its original framing.
    }
    setLoaded(true);
  };

  // Fallback for opted-out devices and for WebGL failures: a cheap, static
  // approximation of the scene's lighting so the hero still looks composed
  // rather than empty. Pure CSS, no paint cost worth measuring.
  if (!enabled || failed) {
    return (
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(160,170,185,0.16)_0%,rgba(120,130,145,0.07)_40%,transparent_75%)]"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={hostRef}
      className={`absolute inset-0 transition-opacity duration-1000 ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      <Spline
        scene="/scene.splinecode"
        onLoad={configureScene}
        onError={() => setFailed(true)}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
