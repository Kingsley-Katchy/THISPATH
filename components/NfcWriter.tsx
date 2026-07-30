"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { checkNfcSupport, writeUrlToTag, type NfcSupport } from "@/lib/nfc";

type Status = "idle" | "waiting" | "success" | "error";

/**
 * Programs a physical NFC card with the owner's profile URL.
 *
 * Web NFC only exists in Chromium on Android, so the unsupported path is the
 * common one on desktop — it shows the URL to copy instead of hiding the
 * feature or pretending it failed.
 */
export default function NfcWriter({ profileUrl }: { profileUrl: string }) {
  const [support, setSupport] = useState<NfcSupport | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  // Feature detection has to happen after mount: the server has no navigator,
  // and rendering a different answer on each side would be a hydration error.
  useEffect(() => {
    setSupport(checkNfcSupport());
    return () => abortRef.current?.abort();
  }, []);

  const write = async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus("waiting");
    setMessage("");

    try {
      await writeUrlToTag(profileUrl, controller.signal);
      setStatus("success");
      setMessage("Card programmed. Tap it with any phone to open your page.");
    } catch (err: any) {
      // An abort is the user cancelling; that is not an error state.
      if (controller.signal.aborted) {
        setStatus("idle");
        return;
      }
      setStatus("error");
      setMessage(err.message || "Writing to the card failed.");
    }
  };

  const cancel = () => {
    abortRef.current?.abort();
    setStatus("idle");
    setMessage("");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable; the URL is on screen to copy by hand.
    }
  };

  return (
    <section className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon icon="mdi:cellphone-nfc" width={24} height={24} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Program your NFC card
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Write your profile link onto a blank card so a tap opens your page.
          </p>
        </div>
      </div>

      <div className="mb-4 rounded-lg bg-gray-50 p-3 dark:bg-gray-800">
        <p className="mb-1 text-xs font-medium text-gray-600 dark:text-gray-400">
          Will be written:
        </p>
        <p className="break-all font-mono text-sm text-gray-900 dark:text-white">
          {profileUrl}
        </p>
      </div>

      {/* support === null means detection hasn't run yet; render nothing
          decisive rather than flashing an incorrect "unsupported" message. */}
      {support?.supported === false && (
        <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 dark:border-amber-500/40 dark:bg-amber-500/10">
          <div className="flex gap-2">
            <Icon
              icon="mdi:information-outline"
              width={20}
              height={20}
              className="shrink-0 text-amber-700 dark:text-amber-400"
            />
            <div>
              <p className="text-sm font-medium text-amber-900 dark:text-amber-200">
                {support.reason}
              </p>
              <button
                type="button"
                onClick={copy}
                className="mt-3 inline-flex items-center gap-2 rounded-lg bg-amber-200 px-3 py-2 text-sm font-semibold text-amber-950 transition hover:bg-amber-300 dark:bg-amber-500/20 dark:text-amber-100 dark:hover:bg-amber-500/30"
              >
                <Icon
                  icon={copied ? "mdi:check" : "mdi:content-copy"}
                  width={16}
                  height={16}
                />
                {copied ? "Copied" : "Copy link instead"}
              </button>
            </div>
          </div>
        </div>
      )}

      {support?.supported && (
        <div className="space-y-3">
          {status === "waiting" ? (
            <div className="flex items-center gap-3 rounded-lg border border-primary/40 bg-primary/5 p-4">
              <div
                className="h-5 w-5 shrink-0 animate-pulse rounded-full bg-primary"
                aria-hidden="true"
              />
              <p className="flex-1 text-sm font-medium text-gray-900 dark:text-white">
                Hold your card against the back of the phone…
              </p>
              <button
                type="button"
                onClick={cancel}
                className="rounded-lg px-3 py-1.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={write}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-background transition hover:opacity-90"
            >
              <Icon icon="mdi:nfc-tap" width={20} height={20} />
              {status === "success" ? "Write another card" : "Write to card"}
            </button>
          )}

          {message && (
            <p
              // Errors interrupt; success waits for a pause.
              role={status === "error" ? "alert" : "status"}
              className={`flex items-start gap-2 text-sm ${
                status === "error"
                  ? "text-red-700 dark:text-red-400"
                  : "text-green-700 dark:text-green-400"
              }`}
            >
              <Icon
                icon={status === "error" ? "mdi:alert-circle" : "mdi:check-circle"}
                width={18}
                height={18}
                className="mt-0.5 shrink-0"
              />
              <span>{message}</span>
            </p>
          )}
        </div>
      )}
    </section>
  );
}
