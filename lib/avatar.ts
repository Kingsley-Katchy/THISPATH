import { supabase } from "./supabase";

/** Accepted image types and the hard size ceiling for an avatar upload. */
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_BYTES = 2 * 1024 * 1024; // 2 MB

/**
 * Uploads an avatar for the given user and returns its public URL.
 *
 * The file lands at `avatars/<userId>/avatar` — one object per user, replaced in
 * place on every upload (`upsert`), so a user never accumulates orphaned images
 * and storage RLS (which keys off the leading folder) always matches. Because
 * the object path is stable, the public URL is too, so we append a cache-busting
 * query param — otherwise the browser would keep showing the previous photo.
 */
export async function uploadAvatar(userId: string, file: File): Promise<string> {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error("Please choose a JPEG, PNG, WebP, or GIF image.");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("That image is over 2 MB. Please choose a smaller one.");
  }

  const path = `${userId}/avatar`;

  const { error: uploadError } = await supabase.storage
    .from("avatars")
    .upload(path, file, { upsert: true, contentType: file.type });

  if (uploadError) throw new Error(uploadError.message);

  const {
    data: { publicUrl },
  } = supabase.storage.from("avatars").getPublicUrl(path);

  // Stable path → stable URL → stale cache. The timestamp forces a refetch and
  // is persisted so the public page and dashboard both bypass the old image.
  const bustedUrl = `${publicUrl}?v=${Date.now()}`;

  const { error: profileError } = await supabase
    .from("user_profiles")
    .update({ avatar_url: bustedUrl })
    .eq("user_id", userId);

  if (profileError) throw new Error(profileError.message);

  return bustedUrl;
}

/** Removes the avatar object and clears avatar_url on the profile. */
export async function removeAvatar(userId: string): Promise<void> {
  const { error: removeError } = await supabase.storage
    .from("avatars")
    .remove([`${userId}/avatar`]);

  if (removeError) throw new Error(removeError.message);

  const { error: profileError } = await supabase
    .from("user_profiles")
    .update({ avatar_url: null })
    .eq("user_id", userId);

  if (profileError) throw new Error(profileError.message);
}
