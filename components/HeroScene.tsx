"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// The Spline runtime is a WebGL engine — far too heavy to put in the initial
// bundle and meaningless on the server. Loading it dynamically with ssr:false
// keeps the hero text at first paint and streams the 3D in after.
const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => null,
});

/**
 * Interactive 3D scene behind the hero. The scene file is self-hosted in
 * /public so the site doesn't depend on Spline's CDN at runtime.
 *
 * Fades in on load so there's no flash of an empty canvas, and quietly renders
 * nothing if WebGL is unavailable — the hero's gradient background stays.
 */
export default function HeroScene() {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  // Spline's onLoad does not reliably reach us through the dynamic import
  // wrapper, and gating opacity on it alone left the scene rendering at
  // opacity:0 — running invisibly. Reveal on onLoad when it does fire, and
  // fall back to a timer so the scene is never stuck hidden. The canvas sits on
  // a black hero, so revealing a frame early is invisible anyway.
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (failed) return null;

  return (
    <div
      className={`absolute inset-0 transition-opacity duration-1000 ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      <Spline
        scene="/scene.splinecode"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
