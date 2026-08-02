"use client";

import { useAuth } from "@/lib/auth-context";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useToasts } from "@/components/Toast";
import ThemeToggle from "@/components/ThemeToggle";
import Icon from "@/components/Icon";

type NavItem = { name: string; href: string; icon: string };
type NavGroup = { heading: string | null; items: NavItem[] };

const NAV: NavGroup[] = [
  {
    heading: null,
    items: [
      { name: "Home", href: "/dashboard", icon: "mdi:view-dashboard" },
      { name: "My Page", href: "/dashboard/pages", icon: "mdi:link-variant" },
      { name: "Analytics", href: "/dashboard/analytics", icon: "mdi:chart-box" },
    ],
  },
  {
    heading: "Cards",
    items: [
      { name: "Link a Card", href: "/dashboard/link-card", icon: "mdi:cellphone-nfc" },
      { name: "Order Cards", href: "/dashboard/order-cards", icon: "mdi:cart" },
      { name: "Orders", href: "/dashboard/orders", icon: "mdi:receipt-text" },
      { name: "Card Designs", href: "/dashboard/nfc-cards", icon: "mdi:credit-card-outline" },
    ],
  },
  {
    heading: "Account",
    items: [{ name: "Settings", href: "/dashboard/settings", icon: "mdi:cog" }],
  },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, profile, loading, signOut } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const toasts = useToasts();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await signOut();
      toasts.success("Logged out");
      router.push("/");
    } catch {
      toasts.error("Failed to log out");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-gray-50 dark:bg-black">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-primary dark:border-gray-700"
          role="status"
        >
          <span className="sr-only">Loading your dashboard</span>
        </div>
      </div>
    );
  }

  const isActive = (href: string) =>
    href === "/dashboard"
      ? pathname === "/dashboard"
      : pathname.startsWith(href);

  const initial = profile?.business_name?.trim().charAt(0).toUpperCase();

  return (
    <div className="min-h-dvh bg-gray-50 dark:bg-black">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-300 md:translate-x-0 dark:border-gray-800 dark:bg-gray-950 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand / identity */}
        <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-4 dark:border-gray-800">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/15 text-primary">
            {profile?.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.avatar_url} alt="" className="h-full w-full object-cover" />
            ) : initial ? (
              <span className="font-bold">{initial}</span>
            ) : (
              <Icon icon="mdi:account" width={22} height={22} />
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate font-semibold text-gray-900 dark:text-white">
              {profile?.business_name || "Your account"}
            </p>
            <p className="truncate text-xs text-gray-500 dark:text-gray-400">
              {profile?.username ? `@${profile.username}` : "No handle yet"}
            </p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {NAV.map((group) => (
            <div key={group.heading ?? "main"} className="mb-4">
              {group.heading && (
                <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                  {group.heading}
                </p>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                        active
                          ? "bg-primary/10 text-primary"
                          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-white"
                      }`}
                    >
                      <Icon icon={item.icon} width={20} height={20} />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          {profile?.is_admin && (
            <div className="mb-4">
              <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                Admin
              </p>
              <Link
                href="/admin"
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-white"
              >
                <Icon icon="mdi:shield-crown" width={20} height={20} />
                Admin Panel
              </Link>
            </div>
          )}
        </nav>

        {/* Footer controls */}
        <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3 dark:border-gray-800">
          <ThemeToggle />
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
          >
            <Icon icon="mdi:logout" width={18} height={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex min-h-dvh flex-col md:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-gray-200 bg-white/80 px-4 py-3 backdrop-blur md:px-8 dark:border-gray-800 dark:bg-gray-950/80">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-700 transition hover:bg-gray-100 md:hidden dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <Icon icon="mdi:menu" width={22} height={22} />
          </button>

          {profile?.username && (
            <a
              href={`/@${profile.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-gray-600"
            >
              <Icon icon="mdi:open-in-new" width={16} height={16} />
              View my page
            </a>
          )}
        </header>

        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
