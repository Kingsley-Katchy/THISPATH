"use client";

import { useAuth } from "@/lib/auth-context";
import { listLinks } from "@/lib/profile-links";
import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import QrCode from "@/components/QrCode";
import { useToasts } from "@/components/Toast";

export default function DashboardPage() {
  const { profile } = useAuth();
  const toasts = useToasts();
  const [stats, setStats] = useState({ totalClicks: 0, links: 0, active: 0 });
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const origin = typeof window === "undefined" ? "" : window.location.origin;
  const publicUrl = profile?.username ? `${origin}/@${profile.username}` : "";

  useEffect(() => {
    if (!profile?.user_id) return;
    let cancelled = false;
    listLinks(profile.user_id)
      .then((rows) => {
        if (cancelled) return;
        setStats({
          totalClicks: rows.reduce((s, l) => s + (l.clicks || 0), 0),
          links: rows.length,
          active: rows.filter((l) => l.active).length,
        });
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [profile?.user_id]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toasts.error("Could not copy the link");
    }
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "My THISCORP page", url: publicUrl });
      } catch {
        /* dismissed */
      }
    } else {
      copyLink();
    }
  };

  const stat = [
    { label: "Link clicks", value: stats.totalClicks, icon: "mdi:cursor-default-click" },
    { label: "Active links", value: `${stats.active}/${stats.links}`, icon: "mdi:link-variant" },
    {
      label: "Status",
      value: profile?.is_published ? "Published" : "Private",
      icon: profile?.is_published ? "mdi:earth" : "mdi:lock",
    },
  ];

  const actions = [
    { name: "Edit my page", href: "/dashboard/pages", icon: "mdi:pencil", desc: "Links, photo, colors" },
    { name: "Link a card", href: "/dashboard/link-card", icon: "mdi:cellphone-nfc", desc: "Connect an NFC card" },
    { name: "Order cards", href: "/dashboard/order-cards", icon: "mdi:cart", desc: "Get physical cards" },
    { name: "Analytics", href: "/dashboard/analytics", icon: "mdi:chart-box", desc: "See your clicks" },
  ];

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl dark:text-white">
          Welcome{profile?.business_name ? `, ${profile.business_name}` : ""}
        </h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Your link-in-bio home base.
        </p>
      </div>

      {/* Your page hub */}
      {profile?.username ? (
        <div className="mb-8 overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
          <div className="flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/15 text-primary">
                {profile.avatar_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={profile.avatar_url} alt="" className="h-full w-full object-cover" />
                ) : (
                  <Icon icon="mdi:account" width={30} height={30} />
                )}
              </div>
              <div className="min-w-0">
                <div className="mb-1 flex items-center gap-2">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    @{profile.username}
                  </h2>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      profile.is_published
                        ? "bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-400"
                        : "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-400"
                    }`}
                  >
                    {profile.is_published ? "Live" : "Private"}
                  </span>
                </div>
                <p className="mb-3 break-all font-mono text-sm text-gray-500 dark:text-gray-400">
                  {publicUrl}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={copyLink}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-black transition hover:bg-primary/90"
                  >
                    <Icon icon={copied ? "mdi:check" : "mdi:content-copy"} width={16} height={16} />
                    {copied ? "Copied" : "Copy link"}
                  </button>
                  <a
                    href={publicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                  >
                    <Icon icon="mdi:open-in-new" width={16} height={16} />
                    Open
                  </a>
                  <button
                    onClick={share}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                  >
                    <Icon icon="mdi:share-variant" width={16} height={16} />
                    Share
                  </button>
                </div>
              </div>
            </div>

            <div className="shrink-0 self-center md:self-auto">
              <QrCode value={publicUrl} filename={`thiscorp-${profile.username}.png`} />
            </div>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-3 divide-x divide-gray-200 border-t border-gray-200 dark:divide-gray-800 dark:border-gray-800">
            {stat.map((s) => (
              <div key={s.label} className="px-4 py-4 text-center">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {loading ? "—" : s.value}
                </p>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mb-8 rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center dark:border-gray-700 dark:bg-gray-900">
          <Icon
            icon="mdi:link-variant-plus"
            width={40}
            height={40}
            className="mx-auto mb-3 text-primary"
          />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Create your page
          </h2>
          <p className="mx-auto mt-1 mb-4 max-w-md text-sm text-gray-600 dark:text-gray-400">
            Claim a username, add your links, and publish — then share it or link
            an NFC card to it.
          </p>
          <Link
            href="/dashboard/pages"
            className="inline-block rounded-lg bg-primary px-6 py-2.5 font-semibold text-black transition hover:bg-primary/90"
          >
            Get started
          </Link>
        </div>
      )}

      {/* Quick actions */}
      <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
        Quick actions
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {actions.map((a) => (
          <Link
            key={a.href}
            href={a.href}
            className="group rounded-xl border border-gray-200 bg-white p-5 transition hover:border-primary/50 hover:shadow-sm dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon icon={a.icon} width={22} height={22} />
            </div>
            <p className="font-semibold text-gray-900 dark:text-white">{a.name}</p>
            <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{a.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
