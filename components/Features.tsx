import Icon from "@/components/Icon";
export default function Features() {
  const features = [
    {
      icon: "mdi:lightning-bolt",
      title: "Fast",
      description: "Instant contact sharing and verification in milliseconds. No apps required.",
    },
    {
      icon: "mdi:sync",
      title: "Flexible",
      description: "Works across the entire THISCORP ecosystem. One identity, multiple services.",
    },
    {
      icon: "mdi:lock",
      title: "Secure",
      description: "Bank-level encryption and verifiable credentials protect your data.",
    },
    {
      icon: "mdi:sprout",
      title: "Eco-Friendly",
      description: "Reusable digital cards eliminate the need for paper business cards.",
    },
    {
      icon: "mdi:link-variant",
      title: "Integrated",
      description: "Seamlessly connects identity, payments, delivery, and more.",
    },
    {
      icon: "mdi:rocket-launch",
      title: "Future-Ready",
      description: "Built on cutting-edge NFC and blockchain technology.",
    },
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-white">Why Choose </span>
            <span className="text-gradient">THISCORP</span>
          </h2>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            We're building Africa's digital future with technology that's secure,
            accessible, and designed for everyone.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-black to-gray-900 border border-primary/20 rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 overflow-hidden"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon icon={feature.icon} width={30} height={30} />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-white/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "10K+", label: "Active Users" },
            { value: "99.9%", label: "Uptime" },
            { value: "6", label: "Services" },
            { value: "24/7", label: "Support" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
