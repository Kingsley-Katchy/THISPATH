"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { listLinks } from "@/lib/profile-links";
import Icon from "@/components/Icon";
import type { ProfileLinkRow } from "@/lib/supabase";

export default function AnalyticsPage() {
  const { profile } = useAuth();
  const [links, setLinks] = useState<ProfileLinkRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile?.user_id) return;
    let cancelled = false;
    listLinks(profile.user_id)
      .then((rows) => {
        if (!cancelled) setLinks(rows);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [profile?.user_id]);

  const totalClicks = links.reduce((sum, l) => sum + (l.clicks || 0), 0);
  const activeCount = links.filter((l) => l.active).length;
  const topLinks = [...links].sort((a, b) => (b.clicks || 0) - (a.clicks || 0));
  const mostClicked = topLinks[0];

  const stats = [
    { label: "Total link clicks", value: totalClicks, icon: "mdi:cursor-default-click" },
    { label: "Active links", value: `${activeCount} / ${links.length}`, icon: "mdi:link-variant" },
    {
      label: "Page status",
      value: profile?.is_published ? "Published" : "Private",
      icon: profile?.is_published ? "mdi:earth" : "mdi:lock",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">
        Analytics
      </h1>
      <p className="mb-8 text-gray-600 dark:text-gray-400">
        Real click data from your link-in-bio page.
      </p>

      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="mb-3 flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <Icon icon={s.icon} width={18} height={18} />
              <p className="text-sm">{s.label}</p>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {loading ? "—" : s.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white">
          Clicks by link
        </h2>

        {loading ? (
          <p className="text-gray-500 dark:text-gray-400">Loading…</p>
        ) : links.length === 0 ? (
          <div className="py-8 text-center">
            <Icon
              icon="mdi:chart-line"
              width={36}
              height={36}
              className="mx-auto mb-3 text-gray-400"
            />
            <p className="font-medium text-gray-900 dark:text-white">No data yet</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Add links and share your page — clicks will show up here.
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {topLinks.map((link) => {
              const pct =
                mostClicked && mostClicked.clicks > 0
                  ? Math.round(((link.clicks || 0) / mostClicked.clicks) * 100)
                  : 0;
              return (
                <li key={link.id} className="flex items-center gap-4">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: link.color || "#3B82F6" }}
                  >
                    <Icon icon={link.icon} width={18} height={18} className="text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center justify-between gap-3">
                      <span className="truncate font-medium text-gray-900 dark:text-white">
                        {link.title}
                        {!link.active && (
                          <span className="ml-2 text-xs font-normal text-gray-400">
                            (inactive)
                          </span>
                        )}
                      </span>
                      <span className="shrink-0 text-sm font-semibold text-gray-900 dark:text-white">
                        {link.clicks} {link.clicks === 1 ? "click" : "clicks"}
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
