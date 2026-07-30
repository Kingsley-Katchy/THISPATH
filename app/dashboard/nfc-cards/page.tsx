"use client";

import { useState } from "react";
import { useToasts } from "@/components/Toast";
import { useAuth } from "@/lib/auth-context";
import NfcWriter from "@/components/NfcWriter";

interface NFCCard {
  id: number;
  name: string;
  design: string;
  color: string;
  accentColor: string;
  selected: boolean;
}

export default function NFCCardsPage() {
  const toasts = useToasts();
  const { profile } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cards, setCards] = useState<NFCCard[]>([
    {
      id: 1,
      name: "Classic Black",
      design: "classic",
      color: "#000000",
      accentColor: "#FFFFFF",
      selected: true,
    },
    {
      id: 2,
      name: "Gradient Blue",
      design: "gradient",
      color: "#3B82F6",
      accentColor: "#1E40AF",
      selected: false,
    },
    {
      id: 3,
      name: "Vibrant Purple",
      design: "modern",
      color: "#9333EA",
      accentColor: "#F3E8FF",
      selected: false,
    },
    {
      id: 4,
      name: "Sunset Orange",
      design: "gradient",
      color: "#F97316",
      accentColor: "#FED7AA",
      selected: false,
    },
    {
      id: 5,
      name: "Ocean Teal",
      design: "modern",
      color: "#06B6D4",
      accentColor: "#CFFAFE",
      selected: false,
    },
    {
      id: 6,
      name: "Rose Pink",
      design: "classic",
      color: "#EC4899",
      accentColor: "#FCE7F3",
      selected: false,
    },
  ]);

  const [showCustomize, setShowCustomize] = useState(false);
  const [customCard, setCustomCard] = useState({
    name: "Custom Design",
    color: "#000000",
    accentColor: "#FFFFFF",
  });

  const handleSelectCard = (id: number) => {
    setCards(
      cards.map((card) => ({
        ...card,
        selected: card.id === id,
      }))
    );
    const selected = cards.find((c) => c.id === id);
    toasts.success(`Selected: ${selected?.name}`);
  };

  const handleAddCustomCard = () => {
    if (!customCard.name.trim()) {
      toasts.error("Please enter a name for your card");
      return;
    }

    const newCard: NFCCard = {
      id: Math.max(...cards.map((c) => c.id), 0) + 1,
      name: customCard.name,
      design: "custom",
      color: customCard.color,
      accentColor: customCard.accentColor,
      selected: false,
    };

    setCards([...cards, newCard]);
    setCustomCard({ name: "Custom Design", color: "#000000", accentColor: "#FFFFFF" });
    setShowCustomize(false);
    toasts.success("Custom card created!");
  };

  const selectedCard = cards.find((c) => c.selected);

  const origin = typeof window === "undefined" ? "" : window.location.origin;
  const profileUrl = profile?.username ? `${origin}/@${profile.username}` : null;

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-0">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-0 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            NFC Cards
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm md:text-base">
            Design and customize your NFC business cards
          </p>
        </div>
        <button
          onClick={() => setShowCustomize(!showCustomize)}
          className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition text-sm md:text-base whitespace-nowrap"
        >
          + Create Custom
        </button>
      </div>

      {/* Programming a physical card is the point of the product, so it sits
          above the design gallery rather than below it. */}
      <div className="mb-8">
        {profileUrl ? (
          <NfcWriter profileUrl={profileUrl} />
        ) : (
          <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-1 text-lg font-bold text-gray-900 dark:text-white">
              Program your NFC card
            </h2>
            <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
              Claim a username first — that&apos;s the link your card will point
              at.
            </p>
            <a
              href="/dashboard/pages"
              className="inline-flex rounded-lg bg-primary px-5 py-2.5 font-semibold text-background transition hover:opacity-90"
            >
              Set up my page
            </a>
          </div>
        )}
      </div>

      {/* Custom Design Form */}
      {showCustomize && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            Design Your Card
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Card Name
              </label>
              <input
                type="text"
                value={customCard.name}
                onChange={(e) =>
                  setCustomCard({ ...customCard, name: e.target.value })
                }
                placeholder="e.g., Corporate Gold"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-500 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                  Primary Color
                </label>
                <div className="flex gap-3 items-center">
                  <input
                    type="color"
                    value={customCard.color}
                    onChange={(e) =>
                      setCustomCard({ ...customCard, color: e.target.value })
                    }
                    className="w-12 h-12 rounded-lg cursor-pointer"
                  />
                  <input
                    type="text"
                    value={customCard.color}
                    onChange={(e) =>
                      setCustomCard({ ...customCard, color: e.target.value })
                    }
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                  Accent Color
                </label>
                <div className="flex gap-3 items-center">
                  <input
                    type="color"
                    value={customCard.accentColor}
                    onChange={(e) =>
                      setCustomCard({ ...customCard, accentColor: e.target.value })
                    }
                    className="w-12 h-12 rounded-lg cursor-pointer"
                  />
                  <input
                    type="text"
                    value={customCard.accentColor}
                    onChange={(e) =>
                      setCustomCard({ ...customCard, accentColor: e.target.value })
                    }
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleAddCustomCard}
                className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
              >
                Create Card
              </button>
              <button
                onClick={() => {
                  setShowCustomize(false);
                  setCustomCard({
                    name: "Custom Design",
                    color: "#000000",
                    accentColor: "#FFFFFF",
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

      {/* Cards Grid */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Available Designs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="cursor-pointer transition-transform hover:scale-105"
              onClick={() => handleSelectCard(card.id)}
            >
              {/* Card Preview */}
              <div
                className={`rounded-xl overflow-hidden shadow-lg p-8 mb-4 relative transition-all ${
                  card.selected
                    ? "ring-4 ring-blue-500 scale-105"
                    : "ring-2 ring-transparent hover:ring-2 hover:ring-gray-300 dark:hover:ring-gray-600"
                }`}
                style={{
                  background: `linear-gradient(135deg, ${card.color} 0%, ${card.accentColor} 100%)`,
                  minHeight: "240px",
                }}
              >
                {/* NFC Chip Icon */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-white/30 rounded-lg flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-white rounded-sm"></div>
                </div>

                {/* Card Content */}
                <div className="flex flex-col h-full justify-between text-white">
                  <div>
                    <p className="text-sm font-semibold opacity-80">NFC Card</p>
                    <h3 className="text-2xl font-bold mt-2">THISCORP</h3>
                  </div>

                  <div>
                    <p className="text-sm opacity-80">Scan to connect</p>
                    <div className="mt-3 flex gap-2">
                      {[...Array(4)].map((_, i) => (
                        <div
                          key={i}
                          className="w-1 h-6 rounded-full opacity-60"
                          style={{ backgroundColor: card.accentColor }}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Selection Checkmark */}
                {card.selected && (
                  <div className="absolute top-4 left-4 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">✓</span>
                  </div>
                )}
              </div>

              {/* Card Info */}
              <div className="text-center">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {card.name}
                </h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectCard(card.id);
                  }}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm transition ${
                    card.selected
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  {card.selected ? "✓ Selected" : "Select"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Current Selection Info */}
      {selectedCard && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Your Selected Design
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Large Preview */}
            <div
              className="rounded-xl overflow-hidden shadow-lg p-8"
              style={{
                background: `linear-gradient(135deg, ${selectedCard.color} 0%, ${selectedCard.accentColor} 100%)`,
                minHeight: "320px",
              }}
            >
              <div className="absolute top-4 right-4 w-8 h-8 bg-white/30 rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-white rounded-sm"></div>
              </div>

              <div className="flex flex-col h-full justify-between text-white">
                <div>
                  <p className="text-sm font-semibold opacity-80">NFC Card</p>
                  <h3 className="text-4xl font-bold mt-2">THISCORP</h3>
                </div>

                <div>
                  <p className="text-sm opacity-80">Scan to connect</p>
                  <div className="mt-3 flex gap-2">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="w-2 h-8 rounded-full opacity-60"
                        style={{ backgroundColor: selectedCard.accentColor }}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Design Details */}
            <div className="space-y-6">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-semibold mb-2">
                  Design Name
                </p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {selectedCard.name}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 font-semibold mb-2">
                    Primary Color
                  </p>
                  <div className="flex gap-3 items-center">
                    <div
                      className="w-12 h-12 rounded-lg shadow"
                      style={{ backgroundColor: selectedCard.color }}
                    ></div>
                    <code className="text-sm font-mono text-gray-900 dark:text-gray-300">
                      {selectedCard.color}
                    </code>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 font-semibold mb-2">
                    Accent Color
                  </p>
                  <div className="flex gap-3 items-center">
                    <div
                      className="w-12 h-12 rounded-lg shadow"
                      style={{ backgroundColor: selectedCard.accentColor }}
                    ></div>
                    <code className="text-sm font-mono text-gray-900 dark:text-gray-300">
                      {selectedCard.accentColor}
                    </code>
                  </div>
                </div>
              </div>

              <button className="w-full px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition">
                Order Cards
              </button>

              <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                Order high-quality NFC business cards with your selected design
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
