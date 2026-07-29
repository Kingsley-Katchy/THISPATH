export interface CardOptions {
  standard: { name: string; price: number; description: string };
  premium: { name: string; price: number; description: string };
  enterprise: { name: string; price: number; description: string };
}

export interface PaystackSettings {
  publicKey: string;
  secretKey: string;
  enabled: boolean;
}

const DEFAULT_CARD_OPTIONS: CardOptions = {
  standard: { name: "Standard NFC Card", price: 25, description: "Basic NFC card with digital identity" },
  premium: { name: "Premium NFC Card", price: 50, description: "Advanced features + custom branding" },
  enterprise: { name: "Enterprise Bundle", price: 100, description: "Bulk pricing + dedicated support" },
};

const DEFAULT_PAYSTACK_SETTINGS: PaystackSettings = {
  publicKey: "",
  secretKey: "",
  enabled: false,
};

export function getCardPrices(): CardOptions {
  if (typeof window === "undefined") {
    return DEFAULT_CARD_OPTIONS;
  }

  try {
    const stored = localStorage.getItem("cardPrices");
    return stored ? JSON.parse(stored) : DEFAULT_CARD_OPTIONS;
  } catch (error) {
    console.error("Error loading card prices:", error);
    return DEFAULT_CARD_OPTIONS;
  }
}

export function getPaystackSettings(): PaystackSettings {
  if (typeof window === "undefined") {
    return DEFAULT_PAYSTACK_SETTINGS;
  }

  try {
    const stored = localStorage.getItem("paystackSettings");
    return stored ? JSON.parse(stored) : DEFAULT_PAYSTACK_SETTINGS;
  } catch (error) {
    console.error("Error loading Paystack settings:", error);
    return DEFAULT_PAYSTACK_SETTINGS;
  }
}

export function useCardPrices() {
  return getCardPrices();
}

export function usePaystackSettings() {
  return getPaystackSettings();
}
