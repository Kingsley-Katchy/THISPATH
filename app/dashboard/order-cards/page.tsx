"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useToasts } from "@/components/Toast";
import { supabase } from "@/lib/supabase";
import { getSiteSettings, type CardOptions, type PaystackSettings } from "@/lib/config";
import Icon from "@/components/Icon";

declare global {
  interface Window {
    PaystackPop: any;
  }
}

const TAX_RATE = 0.1;

export default function OrderCardsPage() {
  const { user, profile } = useAuth();
  const router = useRouter();
  const toasts = useToasts();

  const [cardOptions, setCardOptions] = useState<CardOptions | null>(null);
  const [paystack, setPaystack] = useState<PaystackSettings>({
    publicKey: "",
    enabled: false,
  });
  const [selected, setSelected] = useState<keyof CardOptions>("premium");
  const [quantity, setQuantity] = useState(10);
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getSiteSettings().then(({ cardOptions, paystack }) => {
      if (cancelled) return;
      setCardOptions(cardOptions);
      setPaystack(paystack);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!cardOptions) {
    return (
      <div className="mx-auto max-w-5xl">
        <div className="h-64 animate-pulse rounded-xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-gray-900" />
      </div>
    );
  }

  const current = cardOptions[selected];
  const subtotal = current.price * quantity;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  // Persist the order first so it's recorded no matter which payment path runs.
  const recordOrder = async () => {
    if (!user?.id) throw new Error("You must be signed in.");
    const { error } = await supabase.from("card_orders").insert({
      user_id: user.id,
      product: current.name,
      quantity,
      unit_price: current.price,
      subtotal,
      tax,
      total,
    });
    if (error) throw new Error(error.message);
  };

  const launchPaystack = () => {
    const start = () => {
      if (!window.PaystackPop) {
        toasts.error("Payment gateway unavailable. Your order was still saved.");
        router.push("/dashboard/orders");
        return;
      }
      const handler = window.PaystackPop.setup({
        key: paystack.publicKey,
        email: user?.email,
        amount: Math.round(total * 100),
        ref: `NFCCARD-${user?.id?.slice(0, 8)}-${quantity}x${current.price}`,
        onSuccess: () => {
          toasts.success("Payment successful! We'll process your order.");
          router.push("/dashboard/orders");
        },
        onClose: () => {
          toasts.info("Payment cancelled — your order is saved as pending.");
          router.push("/dashboard/orders");
        },
      });
      handler.openIframe();
    };

    if (!window.PaystackPop) {
      const script = document.createElement("script");
      script.src = "https://js.paystack.co/v1/inline.js";
      script.onload = start;
      document.head.appendChild(script);
    } else {
      start();
    }
  };

  const handlePlaceOrder = async () => {
    setPlacing(true);
    try {
      await recordOrder();
      if (paystack.enabled && paystack.publicKey) {
        launchPaystack();
      } else {
        toasts.success("Order placed! We'll follow up with payment details.");
        router.push("/dashboard/orders");
      }
    } catch (err: any) {
      toasts.error(err.message || "Could not place your order");
      setPlacing(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl dark:text-white">
          Order NFC Cards
        </h1>
        <p className="mt-1 text-sm text-gray-600 md:text-base dark:text-gray-400">
          Premium THISCORP cards, encoded with your unique code and ready to tap.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Card choice */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
              Choose your card
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {(Object.keys(cardOptions) as (keyof CardOptions)[]).map((key) => {
                const card = cardOptions[key];
                const active = selected === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelected(key)}
                    className={`rounded-lg border-2 p-4 text-left transition ${
                      active
                        ? "border-primary bg-primary/5"
                        : "border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600"
                    }`}
                  >
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      {card.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                      {card.description}
                    </p>
                    <p className="mt-3 text-lg font-bold text-primary">
                      ${card.price}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
              Quantity
            </h2>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-900 transition hover:bg-gray-200 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
                aria-label="Decrease quantity"
              >
                <Icon icon="mdi:minus" width={18} height={18} />
              </button>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                }
                className="w-20 rounded-lg border border-gray-300 bg-white px-4 py-2 text-center text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-900 transition hover:bg-gray-200 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
                aria-label="Increase quantity"
              >
                <Icon icon="mdi:plus" width={18} height={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-8 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-6 text-lg font-bold text-gray-900 dark:text-white">
              Order summary
            </h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-600 dark:text-gray-400">Product</dt>
                <dd className="font-medium text-gray-900 dark:text-white">
                  {current.name}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600 dark:text-gray-400">Unit price</dt>
                <dd className="text-gray-900 dark:text-white">${current.price}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600 dark:text-gray-400">Quantity</dt>
                <dd className="text-gray-900 dark:text-white">{quantity}</dd>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-3 dark:border-gray-800">
                <dt className="text-gray-600 dark:text-gray-400">Subtotal</dt>
                <dd className="text-gray-900 dark:text-white">
                  ${subtotal.toFixed(2)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600 dark:text-gray-400">Tax (10%)</dt>
                <dd className="text-gray-900 dark:text-white">${tax.toFixed(2)}</dd>
              </div>
            </dl>

            <div className="my-6 rounded-lg bg-primary/10 p-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
              <p className="text-3xl font-bold text-primary">${total.toFixed(2)}</p>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={placing}
              className="w-full rounded-lg bg-primary px-6 py-3.5 font-bold text-black transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {placing
                ? "Placing order…"
                : paystack.enabled && paystack.publicKey
                  ? "Pay & place order"
                  : "Place order"}
            </button>
            <p className="mt-3 text-center text-xs text-gray-500 dark:text-gray-400">
              {profile?.username
                ? "Cards are encoded to your unique code."
                : "Set up your page so your cards have somewhere to point."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
