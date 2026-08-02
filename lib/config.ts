import { supabase } from "./supabase";
import type { SiteSettings } from "./supabase";

export interface CardOptions {
  standard: { name: string; price: number; description: string };
  premium: { name: string; price: number; description: string };
  enterprise: { name: string; price: number; description: string };
}

/**
 * Client-safe payment settings. There is deliberately **no secret key** here —
 * the checkout uses Paystack inline, which authenticates with the public key
 * alone. The secret key must never reach the browser; any server-side
 * verification belongs in an edge function reading an env var.
 */
export interface PaystackSettings {
  publicKey: string;
  enabled: boolean;
}

const DEFAULT_CARD_OPTIONS: CardOptions = {
  standard: { name: "Standard NFC Card", price: 25, description: "Basic NFC card with digital identity" },
  premium: { name: "Premium NFC Card", price: 50, description: "Advanced features + custom branding" },
  enterprise: { name: "Enterprise Bundle", price: 100, description: "Bulk pricing + dedicated support" },
};

const DEFAULT_PAYSTACK_SETTINGS: PaystackSettings = {
  publicKey: "",
  enabled: false,
};

/**
 * Loads the single site_settings row. Prices and the Paystack public key are
 * global config an admin owns, so they live in the database (readable by anyone
 * via RLS) rather than in each visitor's localStorage — which never reflected
 * the admin's changes on anyone else's device.
 */
export async function getSiteSettings(): Promise<{
  cardOptions: CardOptions;
  paystack: PaystackSettings;
}> {
  const { data, error } = await supabase
    .from("site_settings")
    .select("card_prices, paystack_public_key, paystack_enabled")
    .eq("id", 1)
    .maybeSingle<
      Pick<SiteSettings, "card_prices" | "paystack_public_key" | "paystack_enabled">
    >();

  if (error || !data) {
    return { cardOptions: DEFAULT_CARD_OPTIONS, paystack: DEFAULT_PAYSTACK_SETTINGS };
  }

  return {
    cardOptions: data.card_prices ?? DEFAULT_CARD_OPTIONS,
    paystack: {
      publicKey: data.paystack_public_key ?? "",
      enabled: data.paystack_enabled ?? false,
    },
  };
}

export { DEFAULT_CARD_OPTIONS, DEFAULT_PAYSTACK_SETTINGS };
