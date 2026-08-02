"use client";

import { useAuth } from "@/lib/auth-context";
import { listLinks } from "@/lib/profile-links";
import { useState, useEffect } from "react";
import Icon from "@/components/Icon";

export default function DashboardPage() {
  const { profile } = useAuth();
  const [stats, setStats] = useState({ totalClicks: 0, links: 0, active: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile?.user_id) return;
    let cancelled = false;
    listLinks(profile.user_id)
      .then((rows) => {
        if (cancelled) return;
        setStats({
          totalClicks: rows.reduce((sum, l) => sum + (l.clicks || 0), 0),
          links: rows.length,
          active: rows.filter((l) => l.active).length,
        });
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [profile?.user_id]);

  const cards = [
    { label: "TOTAL LINK CLICKS", value: stats.totalClicks, icon: "mdi:cursor-default-click" },
    { label: "ACTIVE LINKS", value: `${stats.active} / ${stats.links}`, icon: "mdi:link-variant" },
    {
      label: "PAGE STATUS",
      value: profile?.is_published ? "Published" : "Private",
      icon: profile?.is_published ? "mdi:earth" : "mdi:lock",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Welcome, {profile?.business_name || "User"}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Here&apos;s how your link-in-bio page is doing
        </p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.label}
            className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="mb-2 flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <Icon icon={c.icon} width={16} height={16} />
              <p className="text-sm font-medium">{c.label}</p>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {loading ? "—" : c.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <a
          href="/dashboard/pages"
          className="rounded-lg border border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100 p-6 transition hover:border-purple-400 dark:border-purple-700/50 dark:from-purple-900/20 dark:to-purple-800/20 dark:hover:border-purple-600"
        >
          <h3 className="mb-2 text-lg font-bold text-purple-900 dark:text-purple-400">
            Build Your THISPATH Link
          </h3>
          <p className="text-sm text-purple-700 dark:text-purple-300">
            Add links, upload a photo, pick your colors, and publish your page.
          </p>
        </a>

        <a
          href="/checkout"
          className="rounded-lg border border-emerald-200 bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 transition hover:border-emerald-400 dark:border-emerald-700/50 dark:from-emerald-900/20 dark:to-emerald-800/20 dark:hover:border-emerald-600"
        >
          <h3 className="mb-2 text-lg font-bold text-emerald-900 dark:text-emerald-400">
            Order NFC Cards
          </h3>
          <p className="text-sm text-emerald-700 dark:text-emerald-300">
            Get your THISPATH digital identity cards
          </p>
        </a>
      </div>
    </div>
  );
}
