import Icon from "@/components/Icon";
export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Create Profile",
      description: "Set up your digital identity with verified credentials and personal information.",
      icon: "mdi:account-plus",
    },
    {
      number: "02",
      title: "Activate Card",
      description: "Link your NFC-enabled THISPATH card to your profile for instant access.",
      icon: "mdi:credit-card",
    },
    {
      number: "03",
      title: "Tap & Connect",
      description: "Simply tap your card to share contact details, verify identity, or make payments.",
      icon: "mdi:cellphone-nfc",
    },
    {
      number: "04",
      title: "Manage & Grow",
      description: "Track interactions, manage your network, and access the entire THISCORP ecosystem.",
      icon: "mdi:chart-box",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-white">How It </span>
            <span className="text-gradient">Works</span>
          </h2>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Get started with THISPATH in four simple steps. It's fast, secure, and designed for everyone.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 transform -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step Card */}
                <div className="bg-black border border-primary/30 rounded-2xl p-8 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 h-full">
                  {/* Number */}
                  <div className="text-6xl font-bold text-primary/20 mb-4">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon icon={step.icon} width={30} height={30} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/70 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connector Dot */}
                <div className="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="w-4 h-4 bg-primary rounded-full border-4 border-gray-900"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
