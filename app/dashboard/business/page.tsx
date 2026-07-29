"use client";

export default function MyBusinessPage() {
  const businessTools = [
    {
      title: "Online Store",
      description: "Sell products online",
      icon: "🛍️",
      status: "coming-soon",
    },
    {
      title: "Booking Services",
      description: "Let clients book your services",
      icon: "📅",
      status: "coming-soon",
    },
    {
      title: "Blog",
      description: "Share stories and content",
      icon: "📝",
      status: "coming-soon",
    },
    {
      title: "Events",
      description: "Create and manage events",
      icon: "🎪",
      status: "coming-soon",
    },
  ];

  const businessFeatures = [
    {
      title: "Sales",
      description: "Orders, payments, coupons & discounts",
      icon: "💰",
    },
    {
      title: "CRM",
      description: "Contacts, inbox & automations",
      icon: "👥",
    },
    {
      title: "Marketing",
      description: "Email marketing & social posts",
      icon: "📧",
    },
    {
      title: "Analytics",
      description: "Site performance & visitor insights",
      icon: "📊",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-8">My Business</h1>

      {/* Manage Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Manage</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {businessTools.map((tool, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-lg p-6 flex items-center justify-between hover:border-primary/60 transition"
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl">{tool.icon}</span>
                <div>
                  <h3 className="text-lg font-bold text-white">{tool.title}</h3>
                  <p className="text-white/70 text-sm">{tool.description}</p>
                </div>
              </div>
              <button className="px-6 py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition font-semibold">
                Add
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Business Tools Section */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">Business Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {businessFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-lg p-6 hover:border-primary/60 transition cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl">{feature.icon}</span>
                <div>
                  <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                  <p className="text-white/70 text-sm">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
