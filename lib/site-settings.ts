import { supabase } from "./supabase";
import type { SiteSettings } from "./supabase";
import { DEFAULT_CARD_OPTIONS, type CardOptions } from "./config";

export type AdminSettings = {
  cardPrices: CardOptions;
  paystackPublicKey: string;
  paystackEnabled: boolean;
};

/** Loads the settings row for the admin editor. */
export async function loadAdminSettings(): Promise<AdminSettings> {
  const { data, error } = await supabase
    .from("site_settings")
    .select("card_prices, paystack_public_key, paystack_enabled")
    .eq("id", 1)
    .maybeSingle<
      Pick<SiteSettings, "card_prices" | "paystack_public_key" | "paystack_enabled">
    >();

  if (error) throw new Error(error.message);

  return {
    cardPrices: data?.card_prices ?? DEFAULT_CARD_OPTIONS,
    paystackPublicKey: data?.paystack_public_key ?? "",
    paystackEnabled: data?.paystack_enabled ?? false,
  };
}

/**
 * Persists the settings row. The write is gated by the "Admins update site
 * settings" RLS policy, so a non-admin session is rejected by the database even
 * if it reaches this call — the UI check is a convenience, not the boundary.
 */
export async function saveAdminSettings(settings: AdminSettings): Promise<void> {
  const { error } = await supabase
    .from("site_settings")
    .update({
      card_prices: settings.cardPrices,
      paystack_public_key: settings.paystackPublicKey.trim(),
      paystack_enabled: settings.paystackEnabled,
    })
    .eq("id", 1);

  if (error) throw new Error(error.message);
}
