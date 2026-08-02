import { createClient } from "@supabase/supabase-js";
import type { ProfileLinkRow, UserProfile } from "./supabase";
import type { ProfileData } from "@/components/PublicProfile";

/**
 * Anonymous server-side client for public reads.
 *
 * The browser singleton in ./supabase persists its session to localStorage,
 * which does not exist on the server. This one holds no session at all — every
 * query runs as `anon` and is therefore bounded by the same RLS policies a
 * visitor gets.
 */
const supabasePublic = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
  { auth: { persistSession: false, autoRefreshToken: false } }
);

/**
 * Maps a physical card's 7-digit code to the handle it currently points at.
 * Returns null when the code is unknown, unlinked, or its owner's page is not
 * published — the RPC is security definer and only ever reveals a live handle.
 */
export async function resolveCardHandle(code: string): Promise<string | null> {
  const normalized = code.replace(/\D/g, "");
  if (!/^[0-9]{7}$/.test(normalized)) return null;

  const { data, error } = await supabasePublic.rpc("resolve_card_handle", {
    p_code: normalized,
  });

  if (error || !data) return null;
  return data as string;
}

/**
 * Loads a published profile by handle. Returns null when the handle is unknown,
 * unpublished, or Supabase is unreachable — the caller renders a 404 either way,
 * so an outage never leaks as a stack trace on a public page.
 */
export async function getPublicProfile(
  handle: string
): Promise<ProfileData | null> {
  const username = handle.trim().replace(/^@/, "").toLowerCase();
  if (!username) return null;

  const { data: profile, error } = await supabasePublic
    .from("user_profiles")
    .select(
      "user_id, username, bio, profile_color, accent_color, business_name, avatar_url"
    )
    .eq("username", username)
    .eq("is_published", true)
    .maybeSingle<
      Pick<
        UserProfile,
        | "user_id"
        | "username"
        | "bio"
        | "profile_color"
        | "accent_color"
        | "business_name"
        | "avatar_url"
      >
    >();

  if (error || !profile) return null;

  const { data: links } = await supabasePublic
    .from("profile_links")
    .select("id, title, url, icon, type, color, active, clicks")
    .eq("user_id", profile.user_id)
    .eq("active", true)
    .order("position", { ascending: true });

  return {
    username: profile.username ?? username,
    displayName: profile.business_name || null,
    bio: profile.bio ?? "",
    avatarUrl: profile.avatar_url ?? null,
    profileColor: profile.profile_color || "#FF6B6B",
    accentColor: profile.accent_color || "#4ECDC4",
    links: ((links ?? []) as ProfileLinkRow[]).map((l) => ({
      id: l.id,
      title: l.title,
      url: l.url,
      icon: l.icon,
      type: l.type,
      color: l.color,
      active: l.active,
    })),
  };
}
