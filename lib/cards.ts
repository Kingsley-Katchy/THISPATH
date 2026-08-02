import { supabase } from "./supabase";

export type CardRow = {
  id: string;
  code: string;
  user_id: string | null;
  claimed_at: string | null;
  created_at: string;
};

/** Normalises typed input to exactly 7 digits, or null if it can't be one. */
export function normalizeCode(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  return /^[0-9]{7}$/.test(digits) ? digits : null;
}

/**
 * Lists the cards the given user has linked. The owner filter is explicit, not
 * left to RLS: an admin also satisfies the "read all cards" policy, so without
 * it an admin would see every unclaimed card here instead of just their own.
 */
export async function listMyCards(userId: string): Promise<CardRow[]> {
  const { data, error } = await supabase
    .from("cards")
    .select("*")
    .eq("user_id", userId)
    .order("claimed_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []) as CardRow[];
}

/** Links a card to the current user by its 7-digit code. */
export async function claimCard(code: string): Promise<string> {
  const normalized = normalizeCode(code);
  if (!normalized) throw new Error("Enter the 7-digit code printed on your card.");

  const { data, error } = await supabase.rpc("claim_card", { p_code: normalized });
  if (error) throw new Error(error.message);
  return data as string;
}

/** Releases a card the user owns so it can be linked again. */
export async function unlinkCard(code: string): Promise<void> {
  const { error } = await supabase.rpc("unlink_card", { p_code: code });
  if (error) throw new Error(error.message);
}

/** Admin-only: mint a batch of unclaimed codes. Returns the new codes. */
export async function generateCardCodes(count: number): Promise<string[]> {
  const { data, error } = await supabase.rpc("generate_card_codes", {
    p_count: count,
  });
  if (error) throw new Error(error.message);
  return (data ?? []) as string[];
}
