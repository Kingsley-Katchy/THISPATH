"use client";

import HeroScene from "@/components/HeroScene";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Interactive 3D scene. Sits above the gradient but below the copy. */}
      <HeroScene />

      {/* Scrim. Darkens only the top and bottom bands, where the copy sits, and
          leaves the middle clear so the 3D card reads as the centrepiece. An
          even wash over the whole canvas would have muted the object we are
          trying to feature. pointer-events-none so it never blocks the scene. */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.65)_22%,rgba(0,0,0,0.15)_45%,rgba(0,0,0,0.15)_55%,rgba(0,0,0,0.7)_78%,rgba(0,0,0,0.95)_100%)]"
        aria-hidden="true"
      />

      {/* Content.
          A full-height column split top and bottom, which leaves a clear band
          through the middle for the 3D card to occupy — the copy frames the
          object instead of sitting on top of it.

          pointer-events-none lets the cursor through to the Spline canvas, so
          the scene stays draggable/hoverable between the text. Each
          actually-interactive child re-enables pointer events for itself. */}
      <div className="pointer-events-none relative z-10 flex min-h-screen w-full max-w-7xl mx-auto flex-col justify-between px-4 sm:px-6 lg:px-8 py-24 text-center">
        {/* Top band */}
        <div className="space-y-6">
          <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 rounded-full backdrop-blur-sm">
            <p className="text-primary text-sm md:text-base font-medium">
              Africa's Digital Infrastructure. Built on Trust.
            </p>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
            <span className="text-white">The Future of</span>
            <br />
            <span className="text-gradient glow">Digital Identity</span>
          </h1>
        </div>

        {/* Reserved window for the card. justify-between alone collapses on
            shorter viewports — the two text bands meet in the middle and cover
            the object. This keeps a gap open no matter the height. */}
        <div className="min-h-[24vh] flex-1" aria-hidden="true" />

        {/* Bottom band. Trimmed to a single line so it reads at a glance and
            doesn't crowd the card above it. */}
        <div className="space-y-7">
          <p className="mx-auto max-w-xl text-base text-white/75 md:text-lg [text-shadow:0_2px_12px_rgba(0,0,0,0.9)]">
            One tap shares your identity, payments and contacts — powered by
            THISCORP's NFC ecosystem.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="/signup"
              className="pointer-events-auto px-8 py-4 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition-all duration-200 border-glow text-lg shadow-lg shadow-primary/30"
            >
              Get Started
            </a>
            <a
              href="#services"
              className="pointer-events-auto px-8 py-4 bg-white/5 text-primary font-bold rounded-lg border-2 border-primary/60 backdrop-blur-sm hover:bg-primary/10 transition-all duration-200 text-lg"
            >
              Explore Solutions
            </a>
          </div>

          {/* Hint that the scene responds to the cursor — otherwise most
              visitors never discover it's interactive. */}
          <p className="text-sm text-white/40">Move your cursor to explore ✨</p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
