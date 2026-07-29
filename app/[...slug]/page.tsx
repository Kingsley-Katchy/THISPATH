"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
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

interface ProfileData {
  username: string;
  bio: string;
  profileColor: string;
  accentColor: string;
  links: Link[];
}

export default function PublicProfilePage() {
  const params = useParams();
  const slugArray = Array.isArray(params.slug) ? params.slug : [params.slug];
  const username = slugArray[0]?.replace("@", "") || "user";

  const [profile, setProfile] = useState<ProfileData>({
    username: username || "user",
    bio: "Welcome to my link tree! 🌳",
    profileColor: "#FF6B6B",
    accentColor: "#4ECDC4",
    links: [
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
      {
        id: 3,
        title: "YouTube Channel",
        url: "https://youtube.com",
        icon: "mdi:youtube",
        type: "social",
        clicks: 87,
        active: true,
        color: "#FF0000",
      },
      {
        id: 4,
        title: "Email Me",
        url: "mailto:hello@example.com",
        icon: "mdi:email",
        type: "email",
        clicks: 15,
        active: true,
        color: "#9B59B6",
      },
    ],
  });

  const [copied, setCopied] = useState(false);

  const handleLinkClick = (link: Link) => {
    // Track click
    setProfile({
      ...profile,
      links: profile.links.map((l) =>
        l.id === link.id ? { ...l, clicks: l.clicks + 1 } : l
      ),
    });

    // Open link
    if (link.type === "email") {
      window.location.href = link.url;
    } else if (link.type === "phone") {
      window.location.href = `tel:${link.url}`;
    } else {
      window.open(link.url, "_blank");
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeLinks = profile.links.filter((l) => l.active);

  return (
    <div
      className="min-h-screen py-12 px-4 transition-colors duration-300"
      style={{
        background: `linear-gradient(135deg, ${profile.profileColor}20 0%, ${profile.accentColor}20 100%)`,
      }}
    >
      <div className="max-w-md mx-auto">
        {/* Profile Header */}
        <div
          className="rounded-2xl shadow-2xl p-8 text-white text-center mb-8 transition-transform hover:scale-105"
          style={{ backgroundColor: profile.profileColor }}
        >
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full bg-white/20 mx-auto mb-6 flex items-center justify-center">
            <span className="text-4xl">👤</span>
          </div>

          {/* Username */}
          <h1 className="text-3xl font-bold mb-2">@{profile.username}</h1>

          {/* Bio */}
          <p className="text-white/90 mb-6 leading-relaxed">{profile.bio}</p>

          {/* Share Button */}
          <button
            onClick={copyToClipboard}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition backdrop-blur-sm"
          >
            <span>📋</span>
            {copied ? "Copied!" : "Copy Link"}
          </button>
        </div>

        {/* Links Grid */}
        <div className="space-y-4 mb-12">
          {activeLinks.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-8 text-center text-gray-600">
              <p>No links available yet.</p>
            </div>
          ) : (
            activeLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link)}
                className="w-full p-4 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 active:scale-95 text-white font-semibold flex items-center justify-center gap-3 group"
                style={{
                  backgroundColor: link.color || "#3B82F6",
                }}
              >
                <div className="w-6 h-6">
                  <Icon icon={link.icon} width={24} height={24} className="[&_svg]:text-white group-hover:[&_svg]:scale-110" />
                </div>
                <span>{link.title}</span>
              </button>
            ))
          )}
        </div>

        {/* Stats Footer */}
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <p className="text-gray-600 text-sm mb-2">Total Clicks</p>
          <p className="text-4xl font-bold text-gray-900">
            {activeLinks.reduce((sum, link) => sum + link.clicks, 0)}
          </p>
          <p className="text-gray-500 text-xs mt-2">
            {activeLinks.length} active links
          </p>
        </div>

        {/* Powered By */}
        <div className="text-center mt-8 text-gray-600 text-sm">
          <p>
            Created with <span className="text-red-500">❤️</span> by{" "}
            <span className="font-semibold text-gray-900">THISCORP</span>
          </p>
        </div>
      </div>
    </div>
  );
}
