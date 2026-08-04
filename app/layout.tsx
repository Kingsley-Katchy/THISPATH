import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";
import { AuthProvider } from "@/lib/auth-context";
import { ToastProvider } from "@/components/Toast";
import { ThemeProvider } from "@/lib/theme-context";

// Self-hosted by Next at build time: no render-blocking request to Google, no
// FOIT, and the fallback is size-adjusted so swapping in does not shift layout.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Open Graph and canonical URLs must be absolute. Without a base, Next resolves
// them against localhost, so every shared profile link would preview wrongly —
// which matters more here than on most sites, since sharing is the product.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "THISCORP — Your identity, one tap away",
    template: "%s · THISCORP",
  },
  description:
    "NFC-powered digital identity. Share every link, profile, and contact detail with a single tap.",
  openGraph: {
    type: "website",
    siteName: "THISCORP",
    url: "/",
    title: "THISCORP — Your identity, one tap away",
    description:
      "NFC-powered digital identity. Share every link, profile, and contact detail with a single tap.",
  },
  twitter: {
    card: "summary_large_image",
  },
};

// Runs before first paint so the correct theme is already on <html>. Without
// this the page paints in the default theme and then snaps to the stored one.
const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var theme = stored || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <AuthProvider>
            <ToastProvider>
              <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-semibold focus:text-background"
              >
                Skip to main content
              </a>
              <Analytics />
              {children}
            </ToastProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
