"use client";

import { useAuth } from "@/lib/auth-context";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useToasts } from "@/components/Toast";
import ThemeToggle from "@/components/ThemeToggle";
import Icon from "@/components/Icon";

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
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const handleLogout = async () => {
    try {
      await signOut();
      toasts.success("Logged out successfully");
      router.push("/");
    } catch (error: any) {
      toasts.error("Failed to logout");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-white dark:bg-black">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-primary dark:border-gray-700 dark:border-t-primary"
          role="status"
        >
          <span className="sr-only">Loading your dashboard</span>
        </div>
      </div>
    );
  }

  const menuItems = [
    { name: "Home", href: "/dashboard", icon: "mdi:home" },
    { name: "Link in Bio", href: "/dashboard/pages", icon: "mdi:tree" },
    { name: "NFC Cards", href: "/dashboard/nfc-cards", icon: "mdi:credit-card" },
    { name: "Analytics", href: "/dashboard/analytics", icon: "mdi:chart-box" },
    { name: "Tools", href: "/dashboard/business", icon: "mdi:wrench" },
    { name: "Settings", href: "/dashboard/settings", icon: "mdi:cog" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black flex">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar Navigation - Desktop & Mobile */}
      <div
        className={`fixed md:relative z-40 h-screen w-24 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col py-6 px-3 items-center transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Logo & Brand */}
        <div className="px-2 pb-4 border-b border-gray-200 dark:border-gray-800 text-center w-full">
          <h1 className="text-lg font-bold text-gray-900 dark:text-white">
            <span className="text-primary">T</span>C
          </h1>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 py-8">
          <div className="flex flex-col items-center gap-6">
            {menuItems.map((item) => {
              // "/dashboard" would otherwise match every sub-route.
              const isActive =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  // Tells screen readers which destination is the current one.
                  aria-current={isActive ? "page" : undefined}
                  className={`flex w-full flex-col items-center gap-1.5 rounded-lg px-2 py-2.5 transition duration-200 ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                  }`}
                >
                  <Icon icon={item.icon} width={26} height={26} />
                  <span className="text-center text-[11px] font-medium leading-tight">
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Bottom Section */}
        <div className="flex flex-col items-center gap-4 border-t border-gray-200 dark:border-gray-800 pt-4">
          <ThemeToggle />
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full flex-col items-center gap-1.5 rounded-lg px-2 py-2.5 text-red-600 transition duration-200 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
          >
            <Icon icon="mdi:logout" width={26} height={26} />
            <span className="text-[11px] font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col w-full md:w-auto">
        {/* Top Bar */}
        <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 md:px-8 py-4 flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label={sidebarOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={sidebarOpen}
            className="tap-target flex items-center justify-center rounded-lg text-gray-900 transition hover:bg-gray-100 md:hidden dark:text-white dark:hover:bg-gray-800"
          >
            <Icon
              icon={sidebarOpen ? "mdi:close" : "mdi:menu"}
              width={24}
              height={24}
            />
          </button>

          <div className="hidden md:block flex-1">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Welcome, {profile?.business_name || "User"}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {profile?.business_name || "User"}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{user?.email}</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-primary/20 text-primary">
              {profile?.avatar_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profile.avatar_url}
                  alt=""
                  className="h-full w-full object-cover"
                />
              ) : profile?.business_name ? (
                <span className="text-sm font-bold uppercase">
                  {profile.business_name.trim().charAt(0)}
                </span>
              ) : (
                <Icon icon="mdi:account" width={22} height={22} />
              )}
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
