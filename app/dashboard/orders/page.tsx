"use client";

import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/lib/supabase";
import { useState, useEffect } from "react";
import Icon from "@/components/Icon";
import type { CardOrder } from "@/lib/supabase";

export default function OrdersPage() {
  const { profile } = useAuth();
  const [orders, setOrders] = useState<CardOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile?.user_id) return;
    let cancelled = false;
    supabase
      .from("card_orders")
      .select("*")
      .eq("user_id", profile.user_id)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (!cancelled) setOrders((data as CardOrder[]) || []);
      })
      .then(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [profile?.user_id]);

  const statusStyle = (status: string) =>
    status === "completed"
      ? "bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-400"
      : status === "processing"
        ? "bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-400"
        : status === "cancelled"
          ? "bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-400"
          : "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-400";

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="mb-8 text-3xl font-bold text-gray-900 md:text-4xl dark:text-white">
        Orders
      </h1>

      {loading ? (
        <div className="h-40 animate-pulse rounded-xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-gray-900" />
      ) : orders.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-12 text-center dark:border-gray-800 dark:bg-gray-900">
          <Icon
            icon="mdi:receipt-text-outline"
            width={40}
            height={40}
            className="mx-auto mb-3 text-gray-400"
          />
          <p className="mb-1 font-semibold text-gray-900 dark:text-white">
            No orders yet
          </p>
          <p className="mb-5 text-sm text-gray-600 dark:text-gray-400">
            Order NFC cards and they&apos;ll show up here.
          </p>
          <a
            href="/dashboard/order-cards"
            className="inline-block rounded-lg bg-primary px-6 py-3 font-bold text-black transition hover:bg-primary/90"
          >
            Order NFC Cards
          </a>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950/50">
                <tr>
                  {["Order", "Product", "Qty", "Total", "Status", "Date"].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-3 text-left font-semibold text-gray-700 dark:text-gray-300"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="transition hover:bg-gray-50 dark:hover:bg-gray-950/50"
                  >
                    <td className="px-6 py-4 font-mono text-gray-500 dark:text-gray-400">
                      {order.id.slice(0, 8)}
                    </td>
                    <td className="px-6 py-4 text-gray-900 dark:text-white">
                      {order.product}
                    </td>
                    <td className="px-6 py-4 text-gray-900 dark:text-white">
                      {order.quantity}
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                      ${Number(order.total).toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
