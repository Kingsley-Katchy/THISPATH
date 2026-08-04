"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useToasts } from "@/components/Toast";
import Icon from "@/components/Icon";
import NfcWriter from "@/components/NfcWriter";
import {
  claimCard,
  listMyCards,
  normalizeCode,
  unlinkCard,
  type CardRow,
} from "@/lib/cards";

export default function LinkCardPage() {
  const { profile } = useAuth();
  const toasts = useToasts();

  const [code, setCode] = useState("");
  const [linking, setLinking] = useState(false);
  const [cards, setCards] = useState<CardRow[]>([]);
  const [loading, setLoading] = useState(true);

  const origin = typeof window === "undefined" ? "" : window.location.origin;

  useEffect(() => {
    if (!profile?.user_id) return;
    let cancelled = false;
    listMyCards(profile.user_id)
      .then((rows) => !cancelled && setCards(rows))
      .catch(() => undefined)
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [profile?.user_id]);

  const handleLink = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = normalizeCode(code);
    if (!normalized) {
      toasts.error("Enter the 7-digit code printed on your card.");
      return;
    }

    setLinking(true);
    try {
      await claimCard(normalized);
      toasts.success("Card linked! Every tap now opens your page.");
      setCode("");
      if (profile?.user_id) setCards(await listMyCards(profile.user_id));
    } catch (err: any) {
      toasts.error(err.message || "Could not link that card");
    } finally {
      setLinking(false);
    }
  };

  const handleUnlink = async (cardCode: string) => {
    const previous = cards;
    setCards((prev) => prev.filter((c) => c.code !== cardCode));
    try {
      await unlinkCard(cardCode);
      toasts.success("Card unlinked");
    } catch (err: any) {
      setCards(previous);
      toasts.error(err.message || "Could not unlink that card");
    }
  };

  const hasHandle = Boolean(profile?.username);
  const published = Boolean(profile?.is_published);

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl dark:text-white">
          Link a Card
        </h1>
        <p className="mt-1 text-sm text-gray-600 md:text-base dark:text-gray-400">
          Type the 7-digit code on your THISCORP card to connect it to your page.
        </p>
      </div>

      {!hasHandle && (
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm dark:border-amber-500/40 dark:bg-amber-500/10">
          <p className="font-medium text-amber-900 dark:text-amber-200">
            Claim a username first
          </p>
          <p className="mt-1 text-amber-800 dark:text-amber-300/90">
            Your card needs a page to point at.{" "}
            <a href="/dashboard/pages" className="font-semibold underline">
              Set up your page
            </a>
            .
          </p>
        </div>
      )}

      {/* Code entry */}
      <form
        onSubmit={handleLink}
        className="mb-8 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900"
      >
        <label
          htmlFor="card-code"
          className="mb-2 block font-semibold text-gray-900 dark:text-white"
        >
          Card code
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="card-code"
            inputMode="numeric"
            autoComplete="off"
            value={code}
            onChange={(e) =>
              // Keep only digits, cap at 7, and space it as 123-4567 for reading.
              setCode(e.target.value.replace(/\D/g, "").slice(0, 7))
            }
            placeholder="1234567"
            className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-center font-mono text-2xl tracking-[0.4em] text-gray-900 outline-none transition focus:ring-2 focus:ring-primary dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          />
          <button
            type="submit"
            disabled={linking || code.length !== 7}
            className="rounded-lg bg-primary px-6 py-3 font-semibold text-black transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {linking ? "Linking…" : "Link card"}
          </button>
        </div>
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          The code is printed on the back of your card. Linking is instant and the
          card keeps working even if you rename your handle later.
        </p>
      </form>

      {/* Linked cards */}
      <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
        Your linked cards {cards.length > 0 && `(${cards.length})`}
      </h2>

      {loading ? (
        <div className="h-20 animate-pulse rounded-lg border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-gray-900" />
      ) : cards.length === 0 ? (
        <div className="rounded-lg border border-gray-200 bg-white p-8 text-center dark:border-gray-800 dark:bg-gray-900">
          <Icon
            icon="mdi:credit-card-outline"
            width={36}
            height={36}
            className="mx-auto mb-3 text-gray-400"
          />
          <p className="font-medium text-gray-900 dark:text-white">
            No cards linked yet
          </p>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Link your first card with the code above.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {cards.map((card) => {
            const cardUrl = `${origin}/c/${card.code}`;
            return (
              <li
                key={card.id}
                className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-lg font-semibold text-gray-900 dark:text-white">
                      {card.code}
                    </p>
                    <a
                      href={cardUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate text-sm text-primary hover:underline"
                    >
                      {cardUrl}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`hidden rounded-full px-3 py-1 text-xs font-semibold sm:inline ${
                        published
                          ? "bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-400"
                          : "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-400"
                      }`}
                    >
                      {published ? "Live" : "Page private"}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleUnlink(card.code)}
                      className="rounded-lg px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                    >
                      Unlink
                    </button>
                  </div>
                </div>

                {/* Program the physical tag with the stable card URL. */}
                <div className="mt-4">
                  <NfcWriter profileUrl={cardUrl} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
