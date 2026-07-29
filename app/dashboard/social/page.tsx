"use client";

import { useState } from "react";
import { useToasts } from "@/components/Toast";

export default function SocialLinksPage() {
  const toasts = useToasts();
  const [socials, setSocials] = useState({
    instagram: "",
    facebook: "",
    twitter: "",
    linkedin: "",
    youtube: "",
    tiktok: "",
  });

  const platforms = [
    { key: "instagram", label: "Instagram", icon: "📷" },
    { key: "facebook", label: "Facebook", icon: "f" },
    { key: "twitter", label: "Twitter/X", icon: "𝕏" },
    { key: "linkedin", label: "LinkedIn", icon: "in" },
    { key: "youtube", label: "YouTube", icon: "▶️" },
    { key: "tiktok", label: "TikTok", icon: "♪" },
  ];

  const handleChange = (key: string, value: string) => {
    setSocials({ ...socials, [key]: value });
  };

  const handleSave = () => {
    toasts.success("Social links updated");
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-white mb-8">Social Links</h1>

      <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-lg p-6">
        <div className="space-y-6">
          {platforms.map((platform) => (
            <div key={platform.key}>
              <label className="block text-white font-semibold mb-2">
                {platform.label}
              </label>
              <input
                type="url"
                value={socials[platform.key as keyof typeof socials]}
                onChange={(e) => handleChange(platform.key, e.target.value)}
                placeholder={`https://${platform.key}.com/yourprofile`}
                className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
              />
            </div>
          ))}

          <button
            onClick={handleSave}
            className="w-full px-6 py-3 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition mt-8"
          >
            Save Links
          </button>
        </div>
      </div>

      <div className="mt-8 bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
        <p className="text-blue-400 font-semibold mb-2">💡 Tip</p>
        <p className="text-white/70 text-sm">
          Add your social media profile URLs to let visitors connect with you on their favorite platforms.
        </p>
      </div>
    </div>
  );
}
