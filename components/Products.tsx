import Icon from "@/components/Icon";
export default function Products() {
  return (
    <section id="products" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-white">Our </span>
            <span className="text-gradient">Products</span>
          </h2>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Powerful tools designed to simplify your digital life and business operations.
          </p>
        </div>

        {/* Products */}
        <div className="space-y-16">
          {/* NFC Cards */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-4">
                <span className="text-primary text-sm font-semibold">NFC Cards</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Smart Cards for the Digital Age
              </h3>
              <p className="text-white/70 text-lg mb-6 leading-relaxed">
                Replace traditional business cards with intelligent, NFC-enabled
                cards that instantly share your contact information, social profiles,
                and more with a single tap.
              </p>
              <ul className="space-y-3 mb-8">
                {["Instant contact sharing", "Verifiable credentials", "Eco-friendly & reusable", "Custom branding available"].map((feature, idx) => (
                  <li key={idx} className="flex items-center text-white/80">
                    <span className="text-primary mr-3 text-xl">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#get-started"
                className="inline-block px-8 py-3 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition-all duration-200 shadow-lg shadow-primary/30"
              >
                Shop All Cards
              </a>
            </div>
            <div className="order-1 md:order-2">
              <div className="bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-2xl p-12 border border-primary/30 aspect-square flex items-center justify-center">
                <div className="relative w-full h-full max-w-sm">
                  {/* Card Visual */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-40 bg-gradient-to-br from-white via-gray-100 to-white rounded-2xl shadow-2xl border-2 border-primary/50 relative overflow-hidden">
                      <div className="absolute top-6 left-6 w-16 h-16 bg-primary/20 rounded-full"></div>
                      <div className="absolute bottom-6 right-6">
                        <span className="text-2xl font-bold text-primary">THISPATH</span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-primary/5"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Platform */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-2xl p-12 border border-primary/30 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <Icon icon="mdi:truck-delivery" width={72} height={72} className="mb-4 text-primary" />
                  <div className="text-primary text-xl font-bold">THISPORT</div>
                  <div className="text-white/50 text-sm mt-2">Delivery Network</div>
                </div>
              </div>
            </div>
            <div>
              <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-4">
                <span className="text-primary text-sm font-semibold">Logistics</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Peer-to-Peer Delivery Network
              </h3>
              <p className="text-white/70 text-lg mb-6 leading-relaxed">
                Connect senders and verified drivers for fast, secure, and
                affordable deliveries across Africa. Track your packages in
                real-time with our intelligent logistics platform.
              </p>
              <ul className="space-y-3 mb-8">
                {["Real-time tracking", "Verified drivers", "Flexible scheduling", "Transparent pricing"].map((feature, idx) => (
                  <li key={idx} className="flex items-center text-white/80">
                    <span className="text-primary mr-3 text-xl">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#get-started"
                className="inline-block px-8 py-3 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition-all duration-200 shadow-lg shadow-primary/30"
              >
                Book a Delivery
              </a>
            </div>
          </div>

          {/* Business Dashboard */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-4">
                <span className="text-primary text-sm font-semibold">For Business</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Business Dashboard & Analytics
              </h3>
              <p className="text-white/70 text-lg mb-6 leading-relaxed">
                Manage team cards, track engagement, and gain insights into your
                networking activities. Perfect for sales teams, events, and
                corporate operations.
              </p>
              <ul className="space-y-3 mb-8">
                {["Team card management", "Analytics & insights", "Access control", "Custom integrations"].map((feature, idx) => (
                  <li key={idx} className="flex items-center text-white/80">
                    <span className="text-primary mr-3 text-xl">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#get-started"
                className="inline-block px-8 py-3 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition-all duration-200 shadow-lg shadow-primary/30"
              >
                View Dashboard
              </a>
            </div>
            <div className="order-1 md:order-2">
              <div className="bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-2xl p-12 border border-primary/30 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <Icon icon="mdi:chart-box" width={72} height={72} className="mb-4 text-primary" />
                  <div className="text-primary text-xl font-bold">Business Insights</div>
                  <div className="text-white/50 text-sm mt-2">Real-time Analytics</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
