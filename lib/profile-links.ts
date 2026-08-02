import { supabase } from "./supabase";
import type { LinkType, ProfileLinkRow } from "./supabase";

export type LinkDraft = {
  title: string;
  url: string;
  icon: string;
  type: LinkType;
  color: string;
};

/** Postgres unique-violation, raised when a handle is already taken. */
const UNIQUE_VIOLATION = "23505";
/** Check-constraint violation, raised by the username format/reserved rule. */
const CHECK_VIOLATION = "23514";

export async function listLinks(userId: string): Promise<ProfileLinkRow[]> {
  const { data, error } = await supabase
    .from("profile_links")
    .select("*")
    .eq("user_id", userId)
    .order("position", { ascending: true });

  if (error) throw new Error(error.message);
  return (data ?? []) as ProfileLinkRow[];
}

export async function createLink(
  userId: string,
  draft: LinkDraft,
  position: number
): Promise<ProfileLinkRow> {
  const { data, error } = await supabase
    .from("profile_links")
    .insert({ user_id: userId, ...draft, position })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as ProfileLinkRow;
}

export async function updateLink(
  id: string,
  patch: Partial<LinkDraft> & { active?: boolean; position?: number }
): Promise<ProfileLinkRow> {
  const { data, error } = await supabase
    .from("profile_links")
    .update(patch)
    .eq("id", id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as ProfileLinkRow;
}

export async function deleteLink(id: string): Promise<void> {
  const { error } = await supabase.from("profile_links").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

/**
 * Persists the display order of a user's links. Callers pass the ids in the
 * order they should appear; each row's `position` is rewritten to its index so
 * the public page (which sorts by position) matches the dashboard exactly.
 * The writes run in parallel and any failure rejects the whole call, letting
 * the UI roll back to the previous order.
 */
export async function reorderLinks(ids: string[]): Promise<void> {
  const results = await Promise.all(
    ids.map((id, position) =>
      supabase.from("profile_links").update({ position }).eq("id", id)
    )
  );

  const failed = results.find((r) => r.error);
  if (failed?.error) throw new Error(failed.error.message);
}

export type ProfileSettings = {
  username: string;
  bio: string;
  profile_color: string;
  accent_color: string;
  is_published: boolean;
};

export async function saveProfileSettings(
  userId: string,
  settings: ProfileSettings
): Promise<void> {
  const { error } = await supabase
    .from("user_profiles")
    .update({ ...settings, username: settings.username.toLowerCase() })
    .eq("user_id", userId);

  if (!error) return;

  // Translate the two constraint failures a user can actually trigger into
  // something they can act on; anything else surfaces as-is.
  if (error.code === UNIQUE_VIOLATION) {
    throw new Error("That username is already taken. Try another.");
  }
  if (error.code === CHECK_VIOLATION) {
    throw new Error(
      "Usernames must be 3-30 characters, lowercase letters, numbers or underscores, and cannot be a reserved word."
    );
  }
  throw new Error(error.message);
}
