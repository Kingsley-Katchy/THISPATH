"use client";

import { useAuth } from "@/lib/auth-context";
import { useEffect, useRef, useState } from "react";
import { useToasts } from "@/components/Toast";
import IconPicker from "@/components/IconPicker";
import Icon from "@/components/Icon";
import { uploadAvatar, removeAvatar } from "@/lib/avatar";
import type { ProfileLinkRow } from "@/lib/supabase";
import {
  createLink,
  deleteLink,
  listLinks,
  reorderLinks,
  saveProfileSettings,
  updateLink,
} from "@/lib/profile-links";

type Link = ProfileLinkRow;

export default function LinksPage() {
  const { profile, updateProfile } = useAuth();
  const toasts = useToasts();

  const [links, setLinks] = useState<Link[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showNewLink, setShowNewLink] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showCustomize, setShowCustomize] = useState(false);
  const [newLink, setNewLink] = useState({
    title: "",
    url: "",
    icon: "mdi:link",
    // Widened to the full union so an existing link can be loaded in for editing.
    type: "link" as Link["type"],
    color: "#3B82F6",
  });

  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [customization, setCustomization] = useState({
    bio: "",
    profileColor: "#FF6B6B",
    accentColor: "#4ECDC4",
    username: "",
    isPublished: false,
    avatarUrl: null as string | null,
  });

  // Seed the form from the profile once auth resolves.
  useEffect(() => {
    if (!profile) return;
    setCustomization({
      bio: profile.bio ?? "",
      profileColor: profile.profile_color || "#FF6B6B",
      accentColor: profile.accent_color || "#4ECDC4",
      username: profile.username ?? "",
      isPublished: profile.is_published ?? false,
      avatarUrl: profile.avatar_url ?? null,
    });
  }, [profile]);

  // Avatar uploads persist immediately — there's no "save" step for a photo, so
  // the file is stored and the profile row updated the moment one is chosen.
  const handleAvatarChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow re-selecting the same file after a failure
    if (!file || !profile?.user_id) return;

    setUploadingAvatar(true);
    try {
      const url = await uploadAvatar(profile.user_id, file);
      setCustomization((c) => ({ ...c, avatarUrl: url }));
      await updateProfile({ avatar_url: url });
      toasts.success("Photo updated");
    } catch (err: any) {
      toasts.error(err.message || "Could not upload the photo");
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleRemoveAvatar = async () => {
    if (!profile?.user_id) return;
    setUploadingAvatar(true);
    try {
      await removeAvatar(profile.user_id);
      setCustomization((c) => ({ ...c, avatarUrl: null }));
      await updateProfile({ avatar_url: null as any });
      toasts.success("Photo removed");
    } catch (err: any) {
      toasts.error(err.message || "Could not remove the photo");
    } finally {
      setUploadingAvatar(false);
    }
  };

  useEffect(() => {
    if (!profile?.user_id) return;
    let cancelled = false;

    listLinks(profile.user_id)
      .then((rows) => {
        if (!cancelled) setLinks(rows);
      })
      .catch((err) => {
        if (!cancelled) toasts.error(err.message || "Could not load your links");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // toasts is recreated each render; depending on it would re-run the fetch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile?.user_id]);

  const resetForm = () => {
    // Was "🔗", which the icon renderer can't resolve — after adding one link
    // the form reset to a permanently blank icon.
    setNewLink({ title: "", url: "", icon: "mdi:link", type: "link", color: "#3B82F6" });
    setEditingId(null);
    setShowNewLink(false);
  };

  const handleAddLink = async () => {
    if (!newLink.title.trim() || !newLink.url.trim()) {
      toasts.error("Please fill in title and URL");
      return;
    }
    if (!profile?.user_id) return;

    setSaving(true);
    try {
      if (editingId) {
        const updated = await updateLink(editingId, newLink);
        setLinks((prev) =>
          prev.map((l) => (l.id === editingId ? updated : l))
        );
        toasts.success("Link updated");
      } else {
        const created = await createLink(
          profile.user_id,
          newLink,
          links.length
        );
        setLinks((prev) => [...prev, created]);
        toasts.success("Link added");
      }
      resetForm();
    } catch (err: any) {
      toasts.error(err.message || "Could not save the link");
    } finally {
      setSaving(false);
    }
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

  const handleDeleteLink = async (id: string) => {
    const previous = links;
    // Optimistic: the row disappears immediately and is restored if the delete
    // is rejected, so the list never sits frozen waiting on the network.
    setLinks((prev) => prev.filter((l) => l.id !== id));
    try {
      await deleteLink(id);
      toasts.success("Link deleted");
    } catch (err: any) {
      setLinks(previous);
      toasts.error(err.message || "Could not delete the link");
    }
  };

  // Drag-to-reorder (desktop pointer). The up/down buttons remain for keyboard
  // and touch, where native HTML5 drag is unreliable.
  const [draggingId, setDraggingId] = useState<string | null>(null);
  // Order captured when a drag begins, so a failed persist can roll back to it.
  const dragStartOrder = useRef<Link[] | null>(null);

  const handleDragStart = (id: string) => {
    setDraggingId(id);
    dragStartOrder.current = links;
  };

  // Live preview: as the dragged row passes over another, splice it into that
  // slot so the list rearranges under the cursor. Nothing is persisted yet.
  const handleDragOverRow = (overId: string) => {
    if (!draggingId || draggingId === overId) return;
    setLinks((prev) => {
      const from = prev.findIndex((l) => l.id === draggingId);
      const to = prev.findIndex((l) => l.id === overId);
      if (from === -1 || to === -1) return prev;
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  const handleDragEnd = async () => {
    const startOrder = dragStartOrder.current;
    setDraggingId(null);
    dragStartOrder.current = null;
    if (!startOrder) return;

    // Nothing actually moved — skip the write.
    const unchanged =
      startOrder.length === links.length &&
      startOrder.every((l, i) => l.id === links[i].id);
    if (unchanged) return;

    try {
      await reorderLinks(links.map((l) => l.id));
    } catch (err: any) {
      setLinks(startOrder);
      toasts.error(err.message || "Could not reorder your links");
    }
  };

  // Move a link one slot up or down and persist the new order. Optimistic: the
  // list reorders immediately and rolls back if the write is rejected, so
  // dragging feels instant even on a slow connection.
  const moveLink = async (id: string, direction: "up" | "down") => {
    const index = links.findIndex((l) => l.id === id);
    if (index === -1) return;
    const target = direction === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= links.length) return;

    const previous = links;
    const next = [...links];
    [next[index], next[target]] = [next[target], next[index]];
    setLinks(next);

    try {
      await reorderLinks(next.map((l) => l.id));
    } catch (err: any) {
      setLinks(previous);
      toasts.error(err.message || "Could not reorder your links");
    }
  };

  const toggleLinkActive = async (id: string) => {
    const target = links.find((l) => l.id === id);
    if (!target) return;

    const next = !target.active;
    setLinks((prev) =>
      prev.map((l) => (l.id === id ? { ...l, active: next } : l))
    );
    try {
      await updateLink(id, { active: next });
    } catch (err: any) {
      setLinks((prev) =>
        prev.map((l) => (l.id === id ? { ...l, active: !next } : l))
      );
      toasts.error(err.message || "Could not update the link");
    }
  };

  const handleSaveProfile = async () => {
    if (!profile?.user_id) return;
    if (!customization.username.trim()) {
      toasts.error("Pick a username so people can reach your page");
      return;
    }

    setSaving(true);
    try {
      const settings = {
        username: customization.username.trim(),
        bio: customization.bio,
        profile_color: customization.profileColor,
        accent_color: customization.accentColor,
        is_published: customization.isPublished,
      };
      await saveProfileSettings(profile.user_id, settings);
      // Keep the cached profile in the auth context in step with the database.
      await updateProfile(settings);
      toasts.success("Profile saved");
    } catch (err: any) {
      toasts.error(err.message || "Could not save your profile");
    } finally {
      setSaving(false);
    }
  };

  // window is unavailable during the server render of this client component.
  const origin = typeof window === "undefined" ? "" : window.location.origin;
  const publicUrl = `${origin}/@${customization.username || "yourname"}`;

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

          {/* Profile photo. Persists on selection — no separate save step. */}
          <div className="mb-6 flex items-center gap-5">
            <div
              className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full"
              style={{ backgroundColor: customization.profileColor }}
            >
              {customization.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={customization.avatarUrl}
                  alt="Your profile photo"
                  className="h-full w-full object-cover"
                />
              ) : (
                <Icon icon="mdi:account" width={40} height={40} className="text-white" />
              )}
            </div>
            <div className="flex flex-col gap-2">
              <label
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-900 transition hover:bg-gray-200 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700 ${
                  uploadingAvatar ? "pointer-events-none opacity-50" : ""
                }`}
              >
                <Icon icon="mdi:camera" width={18} height={18} />
                {uploadingAvatar
                  ? "Uploading…"
                  : customization.avatarUrl
                    ? "Change photo"
                    : "Upload photo"}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={handleAvatarChange}
                  disabled={uploadingAvatar}
                  className="hidden"
                />
              </label>
              {customization.avatarUrl && !uploadingAvatar && (
                <button
                  type="button"
                  onClick={handleRemoveAvatar}
                  className="text-left text-xs font-medium text-red-600 hover:underline dark:text-red-400"
                >
                  Remove photo
                </button>
              )}
              <p className="text-xs text-gray-500 dark:text-gray-400">
                JPEG, PNG, WebP or GIF · up to 2 MB
              </p>
            </div>
          </div>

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
                <p className="break-all font-mono text-lg text-gray-900 dark:text-white">
                  {publicUrl}
                </p>
              </div>
            </div>

            {/* Nothing is reachable until the owner publishes, so the control
                for it belongs next to the link it activates. */}
            <div className="md:col-span-2 flex flex-col gap-4 border-t border-gray-200 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={customization.isPublished}
                  onChange={(e) =>
                    setCustomization({
                      ...customization,
                      isPublished: e.target.checked,
                    })
                  }
                  className="h-5 w-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500 dark:border-gray-700"
                />
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  Publish my page
                  <span className="block text-xs font-normal text-gray-600 dark:text-gray-400">
                    {customization.isPublished
                      ? "Anyone with the link can see your page."
                      : "Your page is private and returns a 404 to visitors."}
                  </span>
                </span>
              </label>

              <button
                type="button"
                onClick={handleSaveProfile}
                disabled={saving}
                className="rounded-lg bg-purple-600 px-6 py-2.5 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? "Saving…" : "Save profile"}
              </button>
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
                type="button"
                onClick={handleAddLink}
                disabled={saving}
                className="rounded-lg bg-blue-600 px-6 py-2 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving
                  ? "Saving…"
                  : editingId
                    ? "Update Link"
                    : "Add Link"}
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

        {loading ? (
          // Placeholder rows matching the real ones, so the list does not jump
          // when the data lands.
          <div className="grid grid-cols-1 gap-3" aria-busy="true">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-20 animate-pulse rounded-lg border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-gray-900"
              />
            ))}
            <span className="sr-only">Loading your links</span>
          </div>
        ) : links.length === 0 ? (
          <div className="rounded-lg border border-gray-200 bg-white p-12 text-center dark:border-gray-800 dark:bg-gray-900">
            <Icon
              icon="mdi:link-variant-plus"
              width={40}
              height={40}
              className="mx-auto mb-3 text-gray-400"
            />
            <p className="mb-1 text-lg font-semibold text-gray-900 dark:text-white">
              No links yet
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              Add your first link to get started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {links.map((link, index) => (
              <div
                key={link.id}
                draggable
                onDragStart={() => handleDragStart(link.id)}
                onDragOver={(e) => {
                  e.preventDefault();
                  handleDragOverRow(link.id);
                }}
                onDragEnd={handleDragEnd}
                onDrop={(e) => e.preventDefault()}
                className={`bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4 flex items-center justify-between transition hover:border-gray-300 dark:hover:border-gray-700 ${
                  draggingId === link.id ? "opacity-50 ring-2 ring-primary" : ""
                }`}
              >
                {/* Drag handle (desktop) — the whole row is draggable, but the
                    grip makes the affordance obvious. */}
                <div
                  className="mr-1 hidden cursor-grab text-gray-400 active:cursor-grabbing md:block"
                  aria-hidden="true"
                >
                  <Icon icon="mdi:drag-vertical" width={20} height={20} />
                </div>

                {/* Reorder controls. Buttons (not drag-only) so they work with a
                    keyboard and on touch, where drag is fiddly. */}
                <div className="mr-2 flex flex-col">
                  <button
                    type="button"
                    onClick={() => moveLink(link.id, "up")}
                    disabled={index === 0}
                    aria-label={`Move ${link.title} up`}
                    className="rounded p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-gray-800 dark:hover:text-gray-200"
                  >
                    <Icon icon="mdi:chevron-up" width={20} height={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveLink(link.id, "down")}
                    disabled={index === links.length - 1}
                    aria-label={`Move ${link.title} down`}
                    className="rounded p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-gray-800 dark:hover:text-gray-200"
                  >
                    <Icon icon="mdi:chevron-down" width={20} height={20} />
                  </button>
                </div>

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
                    type="button"
                    onClick={() => toggleLinkActive(link.id)}
                    aria-pressed={link.active}
                    className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                      link.active
                        ? "bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-400"
                        : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
                    }`}
                  >
                    <Icon
                      icon={link.active ? "mdi:check-circle" : "mdi:circle-outline"}
                      width={16}
                      height={16}
                    />
                    {link.active ? "Active" : "Inactive"}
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
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-white/20">
                {customization.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={customization.avatarUrl}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : null}
              </div>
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
