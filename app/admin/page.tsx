"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useToasts } from "@/components/Toast";
import { loadAdminSettings, saveAdminSettings } from "@/lib/site-settings";
import { generateCardCodes } from "@/lib/cards";
import { DEFAULT_CARD_OPTIONS, type CardOptions } from "@/lib/config";
import Icon from "@/components/Icon";

type Tier = keyof CardOptions;
type Tab = "prices" | "paystack" | "cards";

export default function AdminPanel() {
  const router = useRouter();
  const { user, profile, loading } = useAuth();
  const toasts = useToasts();

  const [activeTab, setActiveTab] = useState<Tab>("prices");
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);

  const [batchCount, setBatchCount] = useState(10);
  const [generating, setGenerating] = useState(false);
  const [newCodes, setNewCodes] = useState<string[]>([]);

  const [cardPrices, setCardPrices] = useState<CardOptions>(DEFAULT_CARD_OPTIONS);
  const [paystackPublicKey, setPaystackPublicKey] = useState("");
  const [paystackEnabled, setPaystackEnabled] = useState(false);

  const isAdmin = Boolean(profile?.is_admin);

  // Send signed-out visitors to login; everyone else is judged by is_admin once
  // the profile has loaded. The database enforces the same rule on write, so
  // this only decides what to render, never whether a change is allowed.
  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login?redirect=/admin");
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (!isAdmin) return;
    let cancelled = false;
    loadAdminSettings()
      .then((s) => {
        if (cancelled) return;
        setCardPrices(s.cardPrices);
        setPaystackPublicKey(s.paystackPublicKey);
        setPaystackEnabled(s.paystackEnabled);
      })
      .catch((err) => toasts.error(err.message || "Could not load settings"))
      .finally(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveAdminSettings({ cardPrices, paystackPublicKey, paystackEnabled });
      toasts.success("Settings saved");
    } catch (err: any) {
      toasts.error(err.message || "Could not save settings");
    } finally {
      setSaving(false);
    }
  };

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const codes = await generateCardCodes(batchCount);
      setNewCodes(codes);
      toasts.success(`Generated ${codes.length} card codes`);
    } catch (err: any) {
      toasts.error(err.message || "Could not generate codes");
    } finally {
      setGenerating(false);
    }
  };

  const copyCodes = async () => {
    try {
      await navigator.clipboard.writeText(newCodes.join("\n"));
      toasts.success("Codes copied");
    } catch {
      toasts.error("Could not copy");
    }
  };

  const setTierPrice = (tier: Tier, price: number) =>
    setCardPrices((prev) => ({
      ...prev,
      [tier]: { ...prev[tier], price },
    }));

  if (loading || (user && !profile)) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-black">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-gray-700 border-t-primary"
          role="status"
        >
          <span className="sr-only">Loading</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-black text-white">
        <p>Redirecting to login…</p>
      </div>
    );
  }

  // Signed in but not an admin: a clear wall, no settings rendered.
  if (!isAdmin) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-black px-4">
        <div className="w-full max-w-md rounded-2xl border border-red-500/30 bg-gradient-to-br from-gray-900 to-black p-8 text-center">
          <Icon
            icon="mdi:shield-lock-outline"
            width={48}
            height={48}
            className="mx-auto mb-4 text-red-400"
          />
          <h1 className="mb-2 text-2xl font-bold text-white">Not authorised</h1>
          <p className="mb-6 text-white/70">
            Your account doesn&apos;t have admin access to this panel.
          </p>
          <a
            href="/dashboard"
            className="inline-block rounded-lg bg-primary px-6 py-2.5 font-semibold text-black transition hover:bg-primary/90"
          >
            Back to dashboard
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="border-b border-primary/30 bg-gradient-to-r from-gray-900 to-black">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-3xl font-bold">THISCORP Admin</h1>
            <p className="mt-1 text-white/70">
              Signed in as {user.email} · manage pricing and payments
            </p>
          </div>
          <a
            href="/dashboard"
            className="rounded-lg border border-primary/30 bg-primary/10 px-4 py-2 font-semibold text-primary transition hover:bg-primary/20"
          >
            Dashboard
          </a>
        </div>
      </div>

      <div className="border-b border-primary/30">
        <div className="mx-auto flex max-w-7xl gap-8 px-4 sm:px-6 lg:px-8">
          {(["prices", "paystack", "cards"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`border-b-2 px-2 py-4 font-semibold transition ${
                activeTab === tab
                  ? "border-primary text-primary"
                  : "border-transparent text-white/70 hover:text-white"
              }`}
            >
              {tab === "prices"
                ? "Card Pricing"
                : tab === "paystack"
                  ? "Paystack"
                  : "Card Codes"}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {!ready ? (
          <p className="text-white/60">Loading settings…</p>
        ) : activeTab === "prices" ? (
          <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-gray-900 to-black p-8">
            <h2 className="mb-8 text-2xl font-bold">Manage Card Prices</h2>
            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {(Object.keys(cardPrices) as Tier[]).map((tier) => (
                <div
                  key={tier}
                  className="rounded-lg border border-primary/20 bg-black p-6"
                >
                  <h3 className="mb-1 text-lg font-bold capitalize text-white">
                    {cardPrices[tier].name}
                  </h3>
                  <p className="mb-6 text-sm text-white/70">
                    {cardPrices[tier].description}
                  </p>
                  <label className="mb-2 block text-sm text-white/70">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={cardPrices[tier].price}
                    onChange={(e) =>
                      setTierPrice(tier, parseFloat(e.target.value) || 0)
                    }
                    className="w-full rounded-lg border border-primary/30 bg-gray-800 px-4 py-2 text-white outline-none transition focus:border-primary"
                  />
                </div>
              ))}
            </div>
            <button
              onClick={handleSave}
              disabled={saving}
              className="w-full rounded-lg bg-primary px-6 py-4 font-bold text-black transition hover:bg-primary/90 disabled:opacity-50"
            >
              {saving ? "Saving…" : "Save Card Prices"}
            </button>
          </div>
        ) : activeTab === "paystack" ? (
          <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-gray-900 to-black p-8">
            <h2 className="mb-8 text-2xl font-bold">Paystack</h2>

            <div className="mb-8 rounded-lg border border-blue-500/30 bg-blue-500/10 p-4">
              <p className="text-sm text-blue-200">
                Only the <strong>public</strong> key is stored — that&apos;s all
                the checkout needs. Never paste a secret key here; it belongs in a
                server-side environment variable.
              </p>
            </div>

            <div className="mb-8 space-y-6">
              <div className="flex items-center justify-between rounded-lg border border-primary/20 bg-black p-4">
                <div>
                  <h3 className="font-bold text-white">Enable Paystack</h3>
                  <p className="text-sm text-white/70">
                    Offer Paystack as a checkout payment method
                  </p>
                </div>
                <button
                  onClick={() => setPaystackEnabled((v) => !v)}
                  aria-pressed={paystackEnabled}
                  className={`rounded-lg border px-6 py-2 font-semibold transition ${
                    paystackEnabled
                      ? "border-green-500/30 bg-green-500/20 text-green-400"
                      : "border-gray-500/30 bg-gray-500/20 text-gray-400"
                  }`}
                >
                  {paystackEnabled ? "Enabled" : "Disabled"}
                </button>
              </div>

              <div>
                <label className="mb-3 block font-semibold text-white">
                  Public Key
                </label>
                <input
                  type="text"
                  placeholder="pk_live_… or pk_test_…"
                  value={paystackPublicKey}
                  onChange={(e) => setPaystackPublicKey(e.target.value)}
                  className="w-full rounded-lg border border-primary/30 bg-black px-4 py-3 text-white placeholder:text-white/50 outline-none transition focus:border-primary"
                />
              </div>
            </div>

            <button
              onClick={handleSave}
              disabled={saving}
              className="w-full rounded-lg bg-primary px-6 py-4 font-bold text-black transition hover:bg-primary/90 disabled:opacity-50"
            >
              {saving ? "Saving…" : "Save Paystack Settings"}
            </button>
          </div>
        ) : (
          <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-gray-900 to-black p-8">
            <h2 className="mb-2 text-2xl font-bold">Generate Card Codes</h2>
            <p className="mb-8 text-sm text-white/70">
              Mint unclaimed 7-digit codes to print or encode onto physical
              cards. A customer links a card by typing its code, and the stable
              URL <span className="font-mono">/c/&lt;code&gt;</span> then points
              at their page.
            </p>

            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end">
              <div>
                <label className="mb-2 block text-sm text-white/70">
                  How many
                </label>
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={batchCount}
                  onChange={(e) =>
                    setBatchCount(
                      Math.max(1, Math.min(500, parseInt(e.target.value) || 1))
                    )
                  }
                  className="w-32 rounded-lg border border-primary/30 bg-gray-800 px-4 py-2 text-white outline-none transition focus:border-primary"
                />
              </div>
              <button
                onClick={handleGenerate}
                disabled={generating}
                className="rounded-lg bg-primary px-6 py-2.5 font-bold text-black transition hover:bg-primary/90 disabled:opacity-50"
              >
                {generating ? "Generating…" : "Generate"}
              </button>
            </div>

            {newCodes.length > 0 && (
              <div className="rounded-lg border border-primary/20 bg-black p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">
                    {newCodes.length} new codes
                  </p>
                  <button
                    onClick={copyCodes}
                    className="rounded-lg bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary transition hover:bg-primary/20"
                  >
                    Copy all
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1 font-mono text-sm text-white/90 sm:grid-cols-3 md:grid-cols-4">
                  {newCodes.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
