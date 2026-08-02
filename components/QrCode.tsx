"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import Icon from "@/components/Icon";

/**
 * Renders a scannable QR for the given URL plus a download button. The QR is
 * generated entirely in the browser (no network, no third-party image host), so
 * a private profile link never leaves the device to be turned into a code.
 */
export default function QrCode({
  value,
  filename = "thispath-qr.png",
  size = 176,
}: {
  value: string;
  filename?: string;
  size?: number;
}) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(value, {
      width: size * 2, // render at 2x for crisp display and download
      margin: 1,
      errorCorrectionLevel: "M",
      color: { dark: "#0f172a", light: "#ffffff" },
    })
      .then((url) => !cancelled && setDataUrl(url))
      .catch(() => !cancelled && setDataUrl(null));
    return () => {
      cancelled = true;
    };
  }, [value, size]);

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="flex items-center justify-center rounded-xl bg-white p-3 shadow-sm ring-1 ring-gray-200"
        style={{ width: size + 24, height: size + 24 }}
      >
        {dataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={dataUrl}
            alt="QR code for your page"
            width={size}
            height={size}
            className="h-full w-full"
          />
        ) : (
          <div className="h-full w-full animate-pulse rounded bg-gray-100" />
        )}
      </div>
      {dataUrl && (
        <a
          href={dataUrl}
          download={filename}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <Icon icon="mdi:download" width={16} height={16} />
          Download QR
        </a>
      )}
    </div>
  );
}
