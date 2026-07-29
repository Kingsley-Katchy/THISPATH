"use client";

import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/lib/supabase";
import { useState, useEffect } from "react";

export default function OrdersPage() {
  const { profile } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!profile?.user_id) return;

      try {
        const { data } = await supabase
          .from("card_orders")
          .select("*")
          .eq("user_id", profile.user_id)
          .order("created_at", { ascending: false });

        setOrders(data || []);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [profile?.user_id]);

  if (loading) {
    return <div className="text-white">Loading orders...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-8">Orders</h1>

      {orders.length === 0 ? (
        <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-lg p-12 text-center">
          <p className="text-white/70 mb-4">No orders yet</p>
          <a
            href="/checkout"
            className="inline-block px-6 py-3 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition"
          >
            Order NFC Cards
          </a>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-black/50 border-b border-primary/30">
              <tr>
                <th className="px-6 py-4 text-left text-white font-semibold">Order ID</th>
                <th className="px-6 py-4 text-left text-white font-semibold">Product</th>
                <th className="px-6 py-4 text-left text-white font-semibold">Quantity</th>
                <th className="px-6 py-4 text-left text-white font-semibold">Total</th>
                <th className="px-6 py-4 text-left text-white font-semibold">Status</th>
                <th className="px-6 py-4 text-left text-white font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-primary/20 hover:bg-black/50 transition"
                >
                  <td className="px-6 py-4 text-white/70 text-sm font-mono">
                    {order.id.slice(0, 8)}...
                  </td>
                  <td className="px-6 py-4 text-white">{order.product}</td>
                  <td className="px-6 py-4 text-white">{order.quantity}</td>
                  <td className="px-6 py-4 text-white font-semibold">
                    ${order.total.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order.status === "completed"
                          ? "bg-green-500/20 text-green-400"
                          : order.status === "processing"
                          ? "bg-blue-500/20 text-blue-400"
                          : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-white/70 text-sm">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
