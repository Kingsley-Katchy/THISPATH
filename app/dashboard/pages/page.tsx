"use client";

import { useAuth } from "@/lib/auth-context";
import { useState } from "react";
import { useToasts } from "@/components/Toast";
import IconPicker from "@/components/IconPicker";
import Icon from "@/components/Icon";

interface Link {
  id: number;
  title: string;
  url: string;
  icon: string;
  type: "link" | "email" | "phone" | "social";
  clicks: number;
  active: boolean;
  color?: string;
}

export default function LinksPage() {
  const { profile } = useAuth();
  const toasts = useToasts();
  const [links, setLinks] = useState<Link[]>([
    {
      id: 1,
      title: "Visit My Website",
      url: "https://example.com",
      icon: "mdi:globe",
      type: "link",
      clicks: 42,
      active: true,
      color: "#3B82F6",
    },
    {
      id: 2,
      title: "Follow on Instagram",
      url: "https://instagram.com",
      icon: "mdi:instagram",
      type: "social",
      clicks: 128,
      active: true,
      color: "#E1306C",
    },
  ]);

  const [showNewLink, setShowNewLink] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showCustomize, setShowCustomize] = useState(false);
  const [newLink, setNewLink] = useState({
    title: "",
    url: "",
    icon: "mdi:link",
    // Widened to the full union so an existing link can be loaded in for editing.
    type: "link" as Link["type"],
    color: "#3B82F6",
  });

  const [customization, setCustomization] = useState({
    bio: "Your bio here",
    profileColor: "#FF6B6B",
    accentColor: "#4ECDC4",
    username: "yourname",
  });

  const handleAddLink = () => {
    if (!newLink.title || !newLink.url) {
      toasts.error("Please fill in title and URL");
      return;
    }

    if (editingId) {
      setLinks(
        links.map((link) =>
          link.id === editingId
            ? {
                ...link,
                title: newLink.title,
                url: newLink.url,
                icon: newLink.icon,
                type: newLink.type,
                color: newLink.color,
              }
            : link
        )
      );
      toasts.success("Link updated successfully!");
      setEditingId(null);
    } else {
      const link: Link = {
        id: Math.max(...links.map((l) => l.id), 0) + 1,
        title: newLink.title,
        url: newLink.url,
        icon: newLink.icon,
        type: newLink.type,
        clicks: 0,
        active: true,
        color: newLink.color,
      };
      setLinks([...links, link]);
      toasts.success("Link added successfully!");
    }

    // Was "🔗", which the icon renderer can't resolve — after adding one link
    // the form reset to a permanently blank icon.
    setNewLink({ title: "", url: "", icon: "mdi:link", type: "link", color: "#3B82F6" });
    setShowNewLink(false);
  };

  const handleEditLink = (link: Link) => {
    setNewLink({
      title: link.title,
      url: link.url,
      icon: link.icon,
      type: link.type,
      color: link.color || "#3B82F6",
    });
    setEditingId(link.id);
    setShowNewLink(true);
  };

  const handleDeleteLink = (id: number) => {
    setLinks(links.filter((link) => link.id !== id));
    toasts.success("Link deleted!");
  };

  const toggleLinkActive = (id: number) => {
    setLinks(
      links.map((link) =>
        link.id === id ? { ...link, active: !link.active } : link
      )
    );
  };

  const publicUrl = `${window.location.origin}/@${customization.username}`;

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-0">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-0 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Link in Bio
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm md:text-base">
            Create your personal link tree
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <button
            onClick={() => setShowCustomize(!showCustomize)}
            aria-expanded={showCustomize}
            className="flex items-center justify-center gap-2 rounded-lg bg-purple-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700 md:text-base"
          >
            <Icon icon="mdi:palette" width={18} height={18} />
            Customize
          </button>
          <button
            onClick={() => {
              setShowNewLink(!showNewLink);
              setEditingId(null);
              setNewLink({ title: "", url: "", icon: "mdi:link", type: "link", color: "#3B82F6" });
            }}
            className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition text-sm md:text-base"
          >
            + Add Link
          </button>
        </div>
      </div>

      {/* Customization Panel */}
      {showCustomize && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            Customize Your Profile
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Username (for link: @{customization.username})
              </label>
              <input
                type="text"
                value={customization.username}
                onChange={(e) =>
                  setCustomization({
                    ...customization,
                    username: e.target.value.toLowerCase().replace(/\s/g, ""),
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Bio
              </label>
              <textarea
                value={customization.bio}
                onChange={(e) =>
                  setCustomization({ ...customization, bio: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Profile Color
              </label>
              <div className="flex gap-3">
                <input
                  type="color"
                  value={customization.profileColor}
                  onChange={(e) =>
                    setCustomization({
                      ...customization,
                      profileColor: e.target.value,
                    })
                  }
                  className="w-12 h-12 rounded-lg cursor-pointer"
                />
                <div
                  className="flex-1 rounded-lg"
                  style={{
                    backgroundColor: customization.profileColor,
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Accent Color
              </label>
              <div className="flex gap-3">
                <input
                  type="color"
                  value={customization.accentColor}
                  onChange={(e) =>
                    setCustomization({
                      ...customization,
                      accentColor: e.target.value,
                    })
                  }
                  className="w-12 h-12 rounded-lg cursor-pointer"
                />
                <div
                  className="flex-1 rounded-lg"
                  style={{
                    backgroundColor: customization.accentColor,
                  }}
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
                  Your Public Link:
                </p>
                <p className="text-gray-900 dark:text-white font-mono text-lg">{publicUrl}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Link Form */}
      {showNewLink && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            {editingId ? "Edit Link" : "Add New Link"}
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Link Title
              </label>
              <input
                type="text"
                value={newLink.title}
                onChange={(e) => setNewLink({ ...newLink, title: e.target.value })}
                placeholder="e.g., Visit My Website"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-500 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                URL
              </label>
              <input
                type="url"
                value={newLink.url}
                onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                placeholder="https://example.com"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-500 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                  Icon
                </label>
                <IconPicker
                  value={newLink.icon}
                  onChange={(icon) => setNewLink({ ...newLink, icon })}
                />
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                  Type
                </label>
                <select
                  value={newLink.type}
                  onChange={(e) =>
                    setNewLink({
                      ...newLink,
                      type: e.target.value as Link["type"],
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option value="link">Link</option>
                  <option value="social">Social Media</option>
                  <option value="email">Email</option>
                  <option value="phone">Phone</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                  Color
                </label>
                <input
                  type="color"
                  value={newLink.color}
                  onChange={(e) =>
                    setNewLink({ ...newLink, color: e.target.value })
                  }
                  className="w-full h-10 rounded-lg cursor-pointer border border-gray-300 dark:border-gray-700"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleAddLink}
                className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
              >
                {editingId ? "Update Link" : "Add Link"}
              </button>
              <button
                onClick={() => {
                  setShowNewLink(false);
                  setEditingId(null);
                  setNewLink({
                    title: "",
                    url: "",
                    icon: "mdi:link",
                    type: "link",
                    color: "#3B82F6",
                  });
                }}
                className="px-6 py-2 bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-lg hover:bg-gray-400 dark:hover:bg-gray-600 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Links Grid */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Your Links ({links.length})
        </h2>

        {links.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-12 text-center">
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-4">
              No links yet. Add your first link to get started!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {links.map((link) => (
              <div
                key={link.id}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4 flex items-center justify-between hover:border-gray-300 dark:hover:border-gray-700 transition"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center text-xl"
                    style={{ backgroundColor: link.color || "#3B82F6" }}
                  >
                    <Icon icon={link.icon} width={24} height={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {link.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                      {link.url}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {link.clicks} clicks
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleLinkActive(link.id)}
                    className={`px-4 py-2 rounded-lg font-semibold text-sm transition ${
                      link.active
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400"
                    }`}
                  >
                    {link.active ? "✓ Active" : "○ Inactive"}
                  </button>

                  <button
                    onClick={() => handleEditLink(link)}
                    className="px-4 py-2 bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 rounded-lg font-semibold text-sm hover:bg-blue-200 dark:hover:bg-blue-500/30 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDeleteLink(link.id)}
                    className="px-4 py-2 bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400 rounded-lg font-semibold text-sm hover:bg-red-200 dark:hover:bg-red-500/30 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Preview Section */}
      <div className="mt-12 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4 md:p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Preview Your Profile
        </h2>
        <div className="flex justify-center">
          <div className="w-full max-w-sm">
            <div
              className="rounded-lg p-8 text-white text-center"
              style={{ backgroundColor: customization.profileColor }}
            >
              <div className="w-20 h-20 rounded-full bg-white/20 mx-auto mb-4"></div>
              <h3 className="text-2xl font-bold mb-2">@{customization.username}</h3>
              <p className="text-white/80 mb-8">{customization.bio}</p>

              <div className="space-y-3">
                {links
                  .filter((l) => l.active)
                  .map((link) => (
                    <div
                      key={link.id}
                      className="p-4 rounded-lg bg-white/10 hover:bg-white/20 transition cursor-pointer"
                      style={{
                        borderLeft: `4px solid ${link.color || "#3B82F6"}`,
                      }}
                    >
                      <div className="flex items-center gap-3 justify-center">
                        <div className="w-6 h-6">
                          <Icon icon={link.icon} width={24} height={24} className="[&_svg]:text-white" />
                        </div>
                        <span className="font-semibold">{link.title}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
