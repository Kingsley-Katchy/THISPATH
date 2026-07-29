export default function CTA() {
  return (
    <section id="get-started" className="py-24 bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-primary/30 rounded-3xl p-12 md:p-16 shadow-2xl shadow-primary/10">
          {/* Badge */}
          <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
            <span className="text-primary text-sm font-semibold">Join the Revolution</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="text-white">Ready to Go </span>
            <span className="text-gradient glow">Digital</span>
            <span className="text-white">?</span>
          </h2>

          {/* Description */}
          <p className="text-white/70 text-lg md:text-xl mb-10 max-w-3xl mx-auto leading-relaxed">
            Start your journey with THISPATH today. Get your NFC card, activate
            your digital identity, and unlock access to the entire THISCORP
            ecosystem.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="/signup"
              className="px-10 py-4 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition-all duration-200 border-glow text-lg shadow-lg shadow-primary/50"
            >
              Get Your Card Now
            </a>
            <a
              href="#services"
              className="px-10 py-4 bg-transparent text-primary font-bold rounded-lg border-2 border-primary hover:bg-primary/10 transition-all duration-200 text-lg"
            >
              Learn More
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">Secure</p>
                <p className="text-white/60 text-sm mt-1">Bank-Level Encryption</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">Fast</p>
                <p className="text-white/60 text-sm mt-1">5-7 Day Delivery</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">Support</p>
                <p className="text-white/60 text-sm mt-1">24/7 Assistance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
