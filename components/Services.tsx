import Icon from "@/components/Icon";
export default function Services() {
  const services = [
    {
      icon: "mdi:shield-key",
      title: "THISPATH",
      description: "NFC-enabled digital identity, contact sharing, and corporate access control.",
      features: ["Instant Contact Sharing", "Verified Credentials", "Access Control"],
    },
    {
      icon: "mdi:credit-card",
      title: "THISPAY",
      description: "Identity-linked digital payments for secure transactions.",
      features: ["Digital Wallet", "Secure Payments", "Identity Verified"],
    },
    {
      icon: "mdi:truck-delivery",
      title: "THISPORT",
      description: "Peer-to-peer delivery and logistics platform.",
      features: ["P2P Delivery", "Real-time Tracking", "Verified Drivers"],
    },
    {
      icon: "mdi:hospital-box",
      title: "THISCARE",
      description: "Accessible healthcare via verified doctors and pharmacies.",
      features: ["Verified Doctors", "Online Consultations", "Pharmacy Network"],
    },
    {
      icon: "mdi:lightning-bolt",
      title: "THISENERGY",
      description: "Renewable energy solutions for a sustainable future.",
      features: ["Solar Solutions", "Energy Monitoring", "Cost Savings"],
    },
    {
      icon: "mdi:school",
      title: "THISACADEMY",
      description: "Education and training services for skill development.",
      features: ["Online Courses", "Certifications", "Expert Instructors"],
    },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-white">What We </span>
            <span className="text-gradient">Do</span>
          </h2>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            A comprehensive ecosystem of digital solutions designed to transform
            how Africa connects, transacts, and grows.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-black/50 border border-white/10 rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
            >
              {/* Icon */}
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon icon={service.icon} width={30} height={30} />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-white/70 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-white/60">
                    <span className="text-primary mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
