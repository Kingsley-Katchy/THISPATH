"use client";

import { useState, useEffect } from "react";

interface IconPickerProps {
  value: string;
  onChange: (icon: string) => void;
}

const POPULAR_ICONS = [
  // Social Media
  { icon: "mdi:instagram", name: "Instagram", category: "social" },
  { icon: "mdi:facebook", name: "Facebook", category: "social" },
  { icon: "mdi:twitter", name: "Twitter", category: "social" },
  { icon: "mdi:youtube", name: "YouTube", category: "social" },
  { icon: "mdi:linkedin", name: "LinkedIn", category: "social" },
  { icon: "mdi:tiktok", name: "TikTok", category: "social" },
  { icon: "mdi:github", name: "GitHub", category: "social" },
  { icon: "mdi:twitter-x", name: "X (Twitter)", category: "social" },

  // Communication
  { icon: "mdi:email", name: "Email", category: "communication" },
  { icon: "mdi:phone", name: "Phone", category: "communication" },
  { icon: "mdi:whatsapp", name: "WhatsApp", category: "communication" },
  { icon: "mdi:telegram", name: "Telegram", category: "communication" },

  // Links
  { icon: "mdi:link", name: "Link", category: "links" },
  { icon: "mdi:globe", name: "Globe", category: "links" },
  { icon: "mdi:web", name: "Web", category: "links" },
  { icon: "mdi:home", name: "Home", category: "links" },

  // Commerce
  { icon: "mdi:shopping", name: "Shop", category: "commerce" },
  { icon: "mdi:cart", name: "Cart", category: "commerce" },
  { icon: "mdi:amazon", name: "Amazon", category: "commerce" },

  // Media
  { icon: "mdi:camera", name: "Camera", category: "media" },
  { icon: "mdi:video", name: "Video", category: "media" },
  { icon: "mdi:music", name: "Music", category: "media" },
  { icon: "mdi:podcast", name: "Podcast", category: "media" },

  // Other
  { icon: "mdi:heart", name: "Heart", category: "other" },
  { icon: "mdi:star", name: "Star", category: "other" },
  { icon: "mdi:gift", name: "Gift", category: "other" },
  { icon: "mdi:download", name: "Download", category: "other" },
];

export default function IconPicker({ value, onChange }: IconPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", "social", "communication", "links", "commerce", "media", "other"];

  const filteredIcons = POPULAR_ICONS.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                         item.icon.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedIcon = POPULAR_ICONS.find((item) => item.icon === value);

  return (
    <div className="relative">
      <div className="flex gap-3 items-center">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none flex items-center gap-3"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <use href={`https://api.iconify.design/${value}.svg`} />
          </svg>
          <span className="text-sm">{selectedIcon?.name || "Select Icon"}</span>
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-lg z-50 max-h-96 overflow-hidden flex flex-col">
          {/* Search */}
          <div className="p-3 border-b border-gray-200 dark:border-gray-800">
            <input
              type="text"
              placeholder="Search icons..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-500 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            />
          </div>

          {/* Categories */}
          <div className="p-3 border-b border-gray-200 dark:border-gray-800 flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Icons Grid */}
          <div className="overflow-y-auto p-3 grid grid-cols-4 gap-2">
            {filteredIcons.length === 0 ? (
              <div className="col-span-4 text-center py-4 text-gray-500 dark:text-gray-400 text-sm">
                No icons found
              </div>
            ) : (
              filteredIcons.map((item) => (
                <button
                  key={item.icon}
                  type="button"
                  onClick={() => {
                    onChange(item.icon);
                    setIsOpen(false);
                  }}
                  className={`p-3 rounded-lg transition flex flex-col items-center gap-1 group ${
                    value === item.icon
                      ? "bg-blue-100 dark:bg-blue-500/20 border-2 border-blue-600"
                      : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border-2 border-transparent"
                  }`}
                  title={item.name}
                >
                  <svg className="w-6 h-6 text-gray-900 dark:text-white" viewBox="0 0 24 24">
                    <use href={`https://api.iconify.design/${item.icon}.svg`} />
                  </svg>
                  <span className="text-xs text-gray-600 dark:text-gray-400 text-center line-clamp-2">
                    {item.name}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
