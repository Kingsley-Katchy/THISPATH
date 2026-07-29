"use client";

import { useState } from "react";
import { useToasts } from "@/components/Toast";

export default function DesignPage() {
  const toasts = useToasts();
  const [design, setDesign] = useState({
    primaryColor: "#00ff88",
    secondaryColor: "#ffffff",
    fontFamily: "inter",
    layout: "standard",
  });

  const [showPreview, setShowPreview] = useState(false);

  const handleColorChange = (key: string, value: string) => {
    setDesign({ ...design, [key]: value });
  };

  const handleSave = () => {
    toasts.success("Design settings saved");
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold text-white mb-8">Design</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Settings */}
        <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-lg p-6 space-y-6">
          <h2 className="text-xl font-bold text-white">Design Settings</h2>

          <div>
            <label className="block text-white font-semibold mb-2">
              Primary Color
            </label>
            <div className="flex gap-4">
              <input
                type="color"
                value={design.primaryColor}
                onChange={(e) =>
                  handleColorChange("primaryColor", e.target.value)
                }
                className="w-16 h-12 rounded-lg cursor-pointer border border-primary/30"
              />
              <input
                type="text"
                value={design.primaryColor}
                onChange={(e) =>
                  handleColorChange("primaryColor", e.target.value)
                }
                className="flex-1 px-4 py-2 bg-black border border-primary/30 rounded-lg text-white font-mono focus:border-primary outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">
              Secondary Color
            </label>
            <div className="flex gap-4">
              <input
                type="color"
                value={design.secondaryColor}
                onChange={(e) =>
                  handleColorChange("secondaryColor", e.target.value)
                }
                className="w-16 h-12 rounded-lg cursor-pointer border border-primary/30"
              />
              <input
                type="text"
                value={design.secondaryColor}
                onChange={(e) =>
                  handleColorChange("secondaryColor", e.target.value)
                }
                className="flex-1 px-4 py-2 bg-black border border-primary/30 rounded-lg text-white font-mono focus:border-primary outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">
              Font Family
            </label>
            <select
              value={design.fontFamily}
              onChange={(e) => handleColorChange("fontFamily", e.target.value)}
              className="w-full px-4 py-2 bg-black border border-primary/30 rounded-lg text-white focus:border-primary outline-none"
            >
              <option value="inter">Inter (Default)</option>
              <option value="poppins">Poppins</option>
              <option value="roboto">Roboto</option>
              <option value="sora">Sora</option>
            </select>
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">Layout</label>
            <select
              value={design.layout}
              onChange={(e) => handleColorChange("layout", e.target.value)}
              className="w-full px-4 py-2 bg-black border border-primary/30 rounded-lg text-white focus:border-primary outline-none"
            >
              <option value="standard">Standard</option>
              <option value="compact">Compact</option>
              <option value="spacious">Spacious</option>
            </select>
          </div>

          <button
            onClick={handleSave}
            className="w-full px-6 py-3 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition"
          >
            Save Design
          </button>
        </div>

        {/* Preview */}
        <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-lg p-6">
          <h2 className="text-xl font-bold text-white mb-4">Preview</h2>

          <div
            className="w-full h-64 rounded-lg border-2 transition-colors"
            style={{
              borderColor: design.primaryColor,
              backgroundColor: "#0a0a0a",
            }}
          >
            <div className="p-6 h-full flex flex-col justify-between">
              <div>
                <div
                  className="w-12 h-12 rounded-lg mb-4"
                  style={{ backgroundColor: design.primaryColor }}
                ></div>
                <p
                  style={{ color: design.primaryColor }}
                  className="font-bold text-lg mb-2"
                >
                  Your Brand
                </p>
                <p style={{ color: design.secondaryColor }} className="text-sm">
                  Preview how your site will look with these colors
                </p>
              </div>

              <button
                className="px-4 py-2 rounded-lg font-semibold text-black w-full"
                style={{ backgroundColor: design.primaryColor }}
              >
                Call to Action
              </button>
            </div>
          </div>

          <p className="text-white/50 text-xs mt-4 text-center">
            Live preview of your design choices
          </p>
        </div>
      </div>
    </div>
  );
}
