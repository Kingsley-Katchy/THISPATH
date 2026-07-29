"use client";

import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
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
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <p className="text-gray-900 dark:text-white">Loading...</p>
      </div>
    );
  }

  const menuItems = [
    { name: "Home", href: "/dashboard", icon: "mdi:home" },
    { name: "Link in Bio", href: "/dashboard/pages", icon: "mdi:tree" },
    { name: "NFC Cards", href: "/dashboard/nfc-cards", icon: "mdi:credit-card" },
    { name: "Analytics", href: "/dashboard/analytics", icon: "mdi:chart-box" },
    { name: "Tools", href: "/dashboard/business", icon: "mdi:wrench" },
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
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className="flex flex-col items-center gap-2 px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white rounded-lg transition duration-200"
              >
                <div className="w-8 h-8">
                  <Icon
                    icon={item.icon}
                    width={32}
                    height={32}
                    className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                  />
                </div>
                <span className="text-xs font-medium text-center">{item.name}</span>
              </Link>
            ))}
          </div>
        </nav>

        {/* Bottom Section */}
        <div className="flex flex-col items-center gap-4 border-t border-gray-200 dark:border-gray-800 pt-4">
          <ThemeToggle />
          <button
            onClick={handleLogout}
            className="flex flex-col items-center gap-2 px-4 py-2 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 rounded-lg transition duration-200"
          >
            <div className="w-8 h-8">
              <Icon
                icon="mdi:logout"
                width={32}
                height={32}
                className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
              />
            </div>
            <span className="text-xs font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col w-full md:w-auto">
        {/* Top Bar */}
        <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 md:px-8 py-4 flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
          >
            <div className="w-6 h-6">
              <Icon
                icon={sidebarOpen ? "mdi:close" : "mdi:menu"}
                width={24}
                height={24}
                className="text-gray-900 dark:text-white"
              />
            </div>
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
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
              <span className="text-lg">👤</span>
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
