"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AlertsContainer, useAlerts } from "@/components/Alert";
import { ToastContainer, useToasts } from "@/components/Toast";

export default function AdminPanel() {
  const router = useRouter();
  const alerts = useAlerts();
  const toasts = useToasts();
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [activeTab, setActiveTab] = useState("prices");

  // Card Pricing State
  const [cardPrices, setCardPrices] = useState({
    standard: 25,
    premium: 50,
    enterprise: 100,
  });

  // Payment Gateway State
  const [paystackSettings, setPaystackSettings] = useState({
    publicKey: "",
    secretKey: "",
    enabled: false,
  });

  const [otherGateway, setOtherGateway] = useState({
    name: "",
    enabled: false,
  });

  // Load settings from localStorage
  useEffect(() => {
    const storedPassword = localStorage.getItem("adminPassword");
    if (storedPassword) {
      setAdminPassword(storedPassword);
    }

    const storedPrices = localStorage.getItem("cardPrices");
    if (storedPrices) {
      setCardPrices(JSON.parse(storedPrices));
    }

    const storedPaystack = localStorage.getItem("paystackSettings");
    if (storedPaystack) {
      setPaystackSettings(JSON.parse(storedPaystack));
    }
  }, []);

  // Handle login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminPassword) {
      toasts.error("Please set an admin password first.");
      return;
    }
    if (loginPassword === adminPassword) {
      setIsAuthenticated(true);
      toasts.success("Login successful!");
    } else {
      toasts.error("Incorrect password");
    }
  };

  // Handle password setup
  const handleSetPassword = (newPassword: string) => {
    if (newPassword.trim()) {
      setAdminPassword(newPassword);
      localStorage.setItem("adminPassword", newPassword);
      toasts.success("Admin password set successfully!");
    }
  };

  // Save prices
  const handleSavePrices = () => {
    localStorage.setItem("cardPrices", JSON.stringify(cardPrices));
    toasts.success("Card prices updated successfully!");
  };

  // Save Paystack settings
  const handleSavePaystack = () => {
    if (paystackSettings.enabled && (!paystackSettings.publicKey || !paystackSettings.secretKey)) {
      toasts.error("Please fill in all Paystack keys");
      return;
    }
    localStorage.setItem("paystackSettings", JSON.stringify(paystackSettings));
    toasts.success("Paystack settings saved successfully!");
  };

  // Handle logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    setLoginPassword("");
    toasts.info("Logged out successfully");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-2xl p-8">
            <h1 className="text-3xl font-bold text-white mb-2 text-center">THISCORP Admin</h1>
            <p className="text-white/70 text-center mb-8">Access Control Panel</p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-white font-semibold mb-2">Admin Password</label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
                />
              </div>

              {message && (
                <div className={`p-3 rounded-lg text-center font-semibold ${
                  message.includes("✓") ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                }`}>
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="w-full px-4 py-3 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition-all duration-200 shadow-lg shadow-primary/50"
              >
                Login to Admin Panel
              </button>
            </form>

            {!adminPassword && (
              <div className="mt-6 p-4 bg-yellow-500/20 border border-yellow-500/30 rounded-lg">
                <p className="text-yellow-400 text-sm font-semibold mb-3">First Time Setup</p>
                <div className="space-y-2">
                  <input
                    type="password"
                    placeholder="Set admin password"
                    onBlur={(e) => {
                      if (e.target.value.length >= 6) {
                        handleSetPassword(e.target.value);
                      } else if (e.target.value) {
                        setMessage("Password must be at least 6 characters");
                        setTimeout(() => setMessage(""), 3000);
                      }
                    }}
                    className="w-full px-4 py-2 bg-black border border-yellow-500/30 rounded-lg text-white placeholder:text-white/50 focus:border-yellow-500 outline-none transition text-sm"
                  />
                  <p className="text-yellow-300 text-xs">Minimum 6 characters</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="border-b border-primary/30 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">THISCORP Admin Dashboard</h1>
              <p className="text-white/70 mt-1">Manage prices and payment gateways</p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/30 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-primary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab("prices")}
              className={`py-4 px-2 font-semibold border-b-2 transition ${
                activeTab === "prices"
                  ? "border-primary text-primary"
                  : "border-transparent text-white/70 hover:text-white"
              }`}
            >
              Card Pricing
            </button>
            <button
              onClick={() => setActiveTab("paystack")}
              className={`py-4 px-2 font-semibold border-b-2 transition ${
                activeTab === "paystack"
                  ? "border-primary text-primary"
                  : "border-transparent text-white/70 hover:text-white"
              }`}
            >
              Paystack Settings
            </button>
            <button
              onClick={() => setActiveTab("security")}
              className={`py-4 px-2 font-semibold border-b-2 transition ${
                activeTab === "security"
                  ? "border-primary text-primary"
                  : "border-transparent text-white/70 hover:text-white"
              }`}
            >
              Security
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {message && (
          <div className={`mb-6 p-4 rounded-lg font-semibold text-center ${
            message.includes("✓") ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
          }`}>
            {message}
          </div>
        )}

        {/* Card Pricing Tab */}
        {activeTab === "prices" && (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-2xl p-8">
              <h2 className="text-2xl font-bold mb-8">Manage Card Prices</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Standard Card */}
                <div className="bg-black border border-primary/20 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Standard NFC Card</h3>
                  <p className="text-white/70 text-sm mb-6">Basic NFC card with digital identity</p>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-white/70 text-sm mb-2">Price ($)</label>
                      <input
                        type="number"
                        value={cardPrices.standard}
                        onChange={(e) =>
                          setCardPrices({ ...cardPrices, standard: parseFloat(e.target.value) || 0 })
                        }
                        className="w-full px-4 py-2 bg-gray-800 border border-primary/30 rounded-lg text-white focus:border-primary outline-none transition"
                      />
                    </div>
                  </div>
                </div>

                {/* Premium Card */}
                <div className="bg-black border border-primary/20 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Premium NFC Card</h3>
                  <p className="text-white/70 text-sm mb-6">Advanced features + custom branding</p>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-white/70 text-sm mb-2">Price ($)</label>
                      <input
                        type="number"
                        value={cardPrices.premium}
                        onChange={(e) =>
                          setCardPrices({ ...cardPrices, premium: parseFloat(e.target.value) || 0 })
                        }
                        className="w-full px-4 py-2 bg-gray-800 border border-primary/30 rounded-lg text-white focus:border-primary outline-none transition"
                      />
                    </div>
                  </div>
                </div>

                {/* Enterprise Bundle */}
                <div className="bg-black border border-primary/20 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Enterprise Bundle</h3>
                  <p className="text-white/70 text-sm mb-6">Bulk pricing + dedicated support</p>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-white/70 text-sm mb-2">Price ($)</label>
                      <input
                        type="number"
                        value={cardPrices.enterprise}
                        onChange={(e) =>
                          setCardPrices({ ...cardPrices, enterprise: parseFloat(e.target.value) || 0 })
                        }
                        className="w-full px-4 py-2 bg-gray-800 border border-primary/30 rounded-lg text-white focus:border-primary outline-none transition"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleSavePrices}
                className={`w-full px-6 py-4 font-bold rounded-lg transition-all duration-200 ${
                  savedSettings
                    ? "bg-green-500 text-black"
                    : "bg-primary text-black hover:bg-primary/90"
                }`}
              >
                {savedSettings ? "✓ Prices Saved" : "Save Card Prices"}
              </button>
            </div>
          </div>
        )}

        {/* Paystack Settings Tab */}
        {activeTab === "paystack" && (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-2xl p-8">
              <h2 className="text-2xl font-bold mb-8">Paystack Integration</h2>

              <div className="mb-8 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                <p className="text-blue-300 text-sm">
                  Get your Paystack keys from <a href="https://dashboard.paystack.co/settings/developer" target="_blank" rel="noopener noreferrer" className="underline font-semibold">dashboard.paystack.co</a>
                </p>
              </div>

              <div className="space-y-6 mb-8">
                {/* Enable/Disable Toggle */}
                <div className="flex items-center justify-between p-4 bg-black border border-primary/20 rounded-lg">
                  <div>
                    <h3 className="font-bold text-white">Enable Paystack</h3>
                    <p className="text-white/70 text-sm">Activate Paystack as payment method</p>
                  </div>
                  <button
                    onClick={() =>
                      setPaystackSettings({ ...paystackSettings, enabled: !paystackSettings.enabled })
                    }
                    className={`px-6 py-2 rounded-lg font-semibold transition ${
                      paystackSettings.enabled
                        ? "bg-green-500/20 text-green-400 border border-green-500/30"
                        : "bg-gray-500/20 text-gray-400 border border-gray-500/30"
                    }`}
                  >
                    {paystackSettings.enabled ? "Enabled" : "Disabled"}
                  </button>
                </div>

                {/* Paystack Public Key */}
                <div>
                  <label className="block text-white font-semibold mb-3">Public Key</label>
                  <input
                    type="text"
                    placeholder="pk_live_... or pk_test_..."
                    value={paystackSettings.publicKey}
                    onChange={(e) =>
                      setPaystackSettings({ ...paystackSettings, publicKey: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
                  />
                  <p className="text-white/50 text-xs mt-2">Your Paystack public key for client-side authentication</p>
                </div>

                {/* Paystack Secret Key */}
                <div>
                  <label className="block text-white font-semibold mb-3">Secret Key</label>
                  <input
                    type="password"
                    placeholder="sk_live_... or sk_test_..."
                    value={paystackSettings.secretKey}
                    onChange={(e) =>
                      setPaystackSettings({ ...paystackSettings, secretKey: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
                  />
                  <p className="text-white/50 text-xs mt-2">Your Paystack secret key (keep this secure!)</p>
                </div>
              </div>

              <button
                onClick={handleSavePaystack}
                className="w-full px-6 py-4 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition-all duration-200 shadow-lg shadow-primary/50"
              >
                Save Paystack Settings
              </button>

              {/* Test Info */}
              <div className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                <p className="text-yellow-300 text-sm">
                  <strong>Testing:</strong> Use Paystack test keys (pk_test_/sk_test_) during development. Switch to live keys (pk_live_/sk_live_) for production.
                </p>
              </div>
            </div>

            {/* Additional Payment Gateways */}
            <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-2xl p-8">
              <h2 className="text-2xl font-bold mb-8">Additional Payment Gateways</h2>

              <div className="space-y-4">
                <div className="p-4 bg-black border border-primary/20 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-white">Stripe</h3>
                      <p className="text-white/70 text-sm">Coming soon - Stripe integration</p>
                    </div>
                    <span className="px-3 py-1 bg-gray-500/20 text-gray-400 rounded-full text-xs font-semibold">Coming Soon</span>
                  </div>
                </div>

                <div className="p-4 bg-black border border-primary/20 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-white">Flutterwave</h3>
                      <p className="text-white/70 text-sm">Coming soon - Flutterwave integration</p>
                    </div>
                    <span className="px-3 py-1 bg-gray-500/20 text-gray-400 rounded-full text-xs font-semibold">Coming Soon</span>
                  </div>
                </div>

                <div className="p-4 bg-black border border-primary/20 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-white">Square</h3>
                      <p className="text-white/70 text-sm">Coming soon - Square integration</p>
                    </div>
                    <span className="px-3 py-1 bg-gray-500/20 text-gray-400 rounded-full text-xs font-semibold">Coming Soon</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Security Tab */}
        {activeTab === "security" && (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-2xl p-8">
              <h2 className="text-2xl font-bold mb-8">Security Settings</h2>

              <div className="space-y-6">
                {/* Change Password */}
                <div className="p-6 bg-black border border-primary/20 rounded-lg">
                  <h3 className="text-lg font-bold text-white mb-4">Change Admin Password</h3>
                  <div className="space-y-4">
                    <input
                      type="password"
                      placeholder="Current admin password"
                      className="w-full px-4 py-3 bg-gray-800 border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
                    />
                    <input
                      type="password"
                      placeholder="New admin password"
                      onChange={(e) => {
                        if (e.target.value.length >= 6) {
                          handleSetPassword(e.target.value);
                        }
                      }}
                      className="w-full px-4 py-3 bg-gray-800 border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
                    />
                    <p className="text-white/50 text-xs">Minimum 6 characters recommended</p>
                  </div>
                </div>

                {/* Security Best Practices */}
                <div className="p-6 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <h3 className="text-lg font-bold text-blue-300 mb-4">Security Best Practices</h3>
                  <ul className="space-y-2 text-blue-200 text-sm">
                    <li>• Use a strong, unique admin password</li>
                    <li>• Never share your Paystack secret key with anyone</li>
                    <li>• Regularly update your payment gateway credentials</li>
                    <li>• Use HTTPS for all admin communications</li>
                    <li>• Keep your admin URL private and secure</li>
                    <li>• Store API keys in environment variables in production</li>
                  </ul>
                </div>

                {/* Data & Privacy */}
                <div className="p-6 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                  <h3 className="text-lg font-bold text-purple-300 mb-4">Data & Privacy</h3>
                  <p className="text-purple-200 text-sm mb-4">
                    All admin settings are currently stored in browser localStorage. For production use:
                  </p>
                  <ul className="space-y-2 text-purple-200 text-sm">
                    <li>• Move settings to a secure backend database</li>
                    <li>• Implement proper authentication and authorization</li>
                    <li>• Encrypt sensitive data at rest</li>
                    <li>• Use environment variables for API keys</li>
                    <li>• Implement audit logging for all admin actions</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
