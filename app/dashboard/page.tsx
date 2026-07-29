"use client";

import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/lib/supabase";
import { useState, useEffect } from "react";

export default function DashboardPage() {
  const { profile } = useAuth();
  const [stats, setStats] = useState({
    views: 0,
    conversions: 0,
    conversionRate: 0,
    clicks: 0,
    socialClicks: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!profile?.user_id) return;

      try {
        // Simulating analytics data for now
        setStats({
          views: 0,
          conversions: 0,
          conversionRate: 0,
          clicks: 0,
          socialClicks: 0,
        });
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [profile?.user_id]);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Welcome, {profile?.business_name || "User"}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Here's your business overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">TOTAL PAGE VIEWS</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{loading ? "-" : stats.views}</p>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">CONVERTED PAGE VIEWS</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{loading ? "-" : stats.conversions}</p>
          <p className="text-gray-500 dark:text-gray-500 text-xs mt-1">{stats.conversionRate}%</p>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">BUTTON CLICKS</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{loading ? "-" : stats.clicks}</p>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">SOCIAL ICONS CLICKS</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{loading ? "-" : stats.socialClicks}</p>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">ANALYTICS</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">View</p>
        </div>
      </div>



      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <a
          href="/checkout"
          className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 border border-emerald-200 dark:border-emerald-700/50 rounded-lg p-6 hover:border-emerald-400 dark:hover:border-emerald-600 transition"
        >
          <h3 className="text-lg font-bold text-emerald-900 dark:text-emerald-400 mb-2">
            Order NFC Cards
          </h3>
          <p className="text-emerald-700 dark:text-emerald-300 text-sm">
            Get your THISPATH digital identity cards
          </p>
        </a>

        <a
          href="/dashboard/pages"
          className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700/50 rounded-lg p-6 hover:border-purple-400 dark:hover:border-purple-600 transition"
        >
          <h3 className="text-lg font-bold text-purple-900 dark:text-purple-400 mb-2">
            🌳 Build Your This Path Link
          </h3>
          <p className="text-purple-700 dark:text-purple-300 text-sm">
            Create a personalized link in bio page with custom colors and links
          </p>
        </a>
      </div>
    </div>
  );
}
