"use client";

import { useState } from "react";
import { useToasts } from "@/components/Toast";

export default function SiteMenuPage() {
  const toasts = useToasts();
  const [menuItems, setMenuItems] = useState([
    { id: 1, name: "Home", url: "/" },
    { id: 2, name: "About", url: "/about" },
    { id: 3, name: "Services", url: "/services" },
  ]);
  const [newItem, setNewItem] = useState({ name: "", url: "" });
  const [showForm, setShowForm] = useState(false);

  const handleAddItem = () => {
    if (!newItem.name || !newItem.url) {
      toasts.error("Please fill in all fields");
      return;
    }

    setMenuItems([
      ...menuItems,
      { id: Date.now(), name: newItem.name, url: newItem.url },
    ]);
    setNewItem({ name: "", url: "" });
    setShowForm(false);
    toasts.success("Menu item added");
  };

  const handleDelete = (id: number) => {
    setMenuItems(menuItems.filter((item) => item.id !== id));
    toasts.success("Menu item removed");
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-white mb-8">Site Menu</h1>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-white/70">Configure your site navigation menu</p>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition"
          >
            + Add Item
          </button>
        </div>

        {showForm && (
          <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-lg p-6">
            <div className="space-y-4">
              <div>
                <label className="block text-white font-semibold mb-2">
                  Menu Title
                </label>
                <input
                  type="text"
                  value={newItem.name}
                  onChange={(e) =>
                    setNewItem({ ...newItem, name: e.target.value })
                  }
                  placeholder="e.g., About Us"
                  className="w-full px-4 py-2 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">
                  URL
                </label>
                <input
                  type="text"
                  value={newItem.url}
                  onChange={(e) =>
                    setNewItem({ ...newItem, url: e.target.value })
                  }
                  placeholder="e.g., /about"
                  className="w-full px-4 py-2 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleAddItem}
                  className="px-4 py-2 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition"
                >
                  Add
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 bg-gray-500/20 text-white rounded-lg hover:bg-gray-500/30 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-lg overflow-hidden">
          <div className="divide-y divide-primary/20">
            {menuItems.length === 0 ? (
              <div className="p-6 text-center text-white/50">
                No menu items yet. Add one to get started.
              </div>
            ) : (
              menuItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 flex items-center justify-between hover:bg-black/50 transition"
                >
                  <div>
                    <p className="text-white font-semibold">{item.name}</p>
                    <p className="text-white/50 text-sm">{item.url}</p>
                  </div>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="px-3 py-1 text-red-400 hover:bg-red-500/20 rounded transition"
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
