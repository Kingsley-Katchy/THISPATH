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

      {/* Scrim. The scene carries its own lettering, which collided with the
          headline and made both unreadable. This darkens the middle of the
          canvas so the copy reads cleanly while the 3D still shows through at
          the edges. pointer-events-none so it never blocks the scene. */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.7)_45%,rgba(0,0,0,0.25)_100%)]"
        aria-hidden="true"
      />

      {/* Content.
          pointer-events-none lets the cursor through to the Spline canvas, so
          the scene stays draggable/hoverable in the gaps between the text. Each
          actually-interactive child re-enables pointer events for itself. */}
      <div className="pointer-events-none relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="space-y-8">
          {/* Tagline */}
          <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
            <p className="text-primary text-sm md:text-base font-medium">
              Africa's Digital Infrastructure. Built on Trust.
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight">
            <span className="text-white">The Future of</span>
            <br />
            <span className="text-gradient glow">Digital Identity</span>
            <br />
            <span className="text-white">Starts Here</span>
          </h1>

          {/* Description */}
          <p className="text-white/70 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            THISCORP is a next-generation digital ecosystem enabling seamless
            identity, payments, logistics, and connectivity across Africa. Our
            flagship solution, THISPATH, delivers secure, NFC-powered digital
            identity and networking solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <a
              href="/signup"
              className="pointer-events-auto px-8 py-4 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition-all duration-200 border-glow text-lg shadow-lg shadow-primary/50"
            >
              Get Started
            </a>
            <a
              href="#services"
              className="pointer-events-auto px-8 py-4 bg-transparent text-primary font-bold rounded-lg border-2 border-primary hover:bg-primary/10 transition-all duration-200 text-lg"
            >
              Explore Solutions
            </a>
          </div>

          {/* Hint that the scene responds to the cursor — otherwise most
              visitors never discover it's interactive. */}
          <p className="pt-8 text-sm text-white/40">
            Move your cursor to explore ✨
          </p>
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
