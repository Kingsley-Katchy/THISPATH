"use client";

import { useAuth } from "@/lib/auth-context";
import { useState } from "react";
import { useToasts } from "@/components/Toast";

export default function SettingsPage() {
  const { profile, updateProfile } = useAuth();
  const toasts = useToasts();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    businessName: profile?.business_name || "",
    phone: profile?.phone || "",
    industry: profile?.industry || "",
    address: profile?.address || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await updateProfile({
        business_name: formData.businessName,
        phone: formData.phone,
        industry: formData.industry,
        address: formData.address,
      } as any);

      toasts.success("Profile updated successfully!");
    } catch (error: any) {
      toasts.error(error.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Settings</h1>

      <div className="space-y-8">
        {/* General Settings */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">General</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-900 dark:text-white font-semibold mb-2">Business Name</label>
              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:border-primary outline-none transition"
              />
            </div>

            <div>
              <label className="block text-gray-900 dark:text-white font-semibold mb-2">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:border-primary outline-none transition"
              />
            </div>

            <div>
              <label className="block text-gray-900 dark:text-white font-semibold mb-2">Industry</label>
              <select
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:border-primary outline-none transition"
              >
                <option value="retail">Retail</option>
                <option value="tech">Technology</option>
                <option value="healthcare">Healthcare</option>
                <option value="finance">Finance</option>
                <option value="logistics">Logistics</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-900 dark:text-white font-semibold mb-2">Business Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:border-primary outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition-all duration-200 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>

        {/* Account Settings */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Account</h2>

          <div className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">Email Address</p>
              <p className="text-gray-900 dark:text-white font-semibold">{profile?.user_id}</p>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">Account Status</p>
              <p className="text-green-600 dark:text-green-400 font-semibold">✓ Verified</p>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 rounded-lg p-6">
          <h2 className="text-xl font-bold text-red-700 dark:text-red-400 mb-6">Danger Zone</h2>

          <button className="px-6 py-3 bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400 font-semibold rounded-lg hover:bg-red-200 dark:hover:bg-red-500/30 transition border border-red-200 dark:border-red-500/30">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
