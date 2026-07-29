"use client";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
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
              className="px-8 py-4 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition-all duration-200 border-glow text-lg shadow-lg shadow-primary/50"
            >
              Get Started
            </a>
            <a
              href="#services"
              className="px-8 py-4 bg-transparent text-primary font-bold rounded-lg border-2 border-primary hover:bg-primary/10 transition-all duration-200 text-lg"
            >
              Explore Solutions
            </a>
          </div>

          {/* Visual Element Placeholder */}
          <div className="pt-12 md:pt-16">
            <div className="relative max-w-4xl mx-auto">
              {/* NFC Card Visual Placeholder */}
              <div className="relative aspect-video rounded-2xl bg-gradient-to-br from-black via-gray-900 to-black border-2 border-primary/30 overflow-hidden shadow-2xl shadow-primary/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-48 h-32 mx-auto bg-gradient-to-br from-white via-gray-100 to-white rounded-xl shadow-2xl relative border-2 border-primary/50">
                      <div className="absolute top-4 left-4 w-12 h-12 bg-primary/20 rounded-full"></div>
                      <div className="absolute bottom-4 right-4">
                        <span className="text-xs font-bold text-primary">THISPATH</span>
                      </div>
                    </div>
                    <p className="text-white/50 text-sm">Tap. Connect. Verified.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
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
