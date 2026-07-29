"use client";

export default function AnalyticsPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-8">Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-lg p-6">
          <p className="text-white/70 text-sm mb-2">Total Visitors</p>
          <p className="text-3xl font-bold text-primary">0</p>
          <p className="text-white/50 text-xs mt-2">This month</p>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-lg p-6">
          <p className="text-white/70 text-sm mb-2">Conversion Rate</p>
          <p className="text-3xl font-bold text-primary">0%</p>
          <p className="text-white/50 text-xs mt-2">Page views to orders</p>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-lg p-6">
          <p className="text-white/70 text-sm mb-2">Avg. Time on Site</p>
          <p className="text-3xl font-bold text-primary">0s</p>
          <p className="text-white/50 text-xs mt-2">Average duration</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-lg p-8 text-center">
        <p className="text-white/70 mb-4">Analytics coming soon</p>
        <p className="text-white/50 text-sm">Analytics tracking will be enabled once you have active traffic on your pages</p>
      </div>
    </div>
  );
}
