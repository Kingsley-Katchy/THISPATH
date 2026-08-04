"use client";

import Script from "next/script";

export default function Analytics() {
  const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || "";

  // The placeholder from .env.local.example is a real value as far as the old
  // emptiness check was concerned, so an unconfigured environment still shipped
  // a googletagmanager request to a property that does not exist — a
  // third-party round trip on every page view, collecting nothing. Treat any
  // ID that is still the placeholder shape as unset.
  const isPlaceholder = /^G-X+$/i.test(GA_TRACKING_ID);

  if (!GA_TRACKING_ID || isPlaceholder) {
    return null;
  }

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_TRACKING_ID}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
    </>
  );
}
