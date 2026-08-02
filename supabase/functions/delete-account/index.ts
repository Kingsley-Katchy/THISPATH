// Hard-deletes the authenticated user's account.
//
// The browser can't remove an auth.users row, so deletion runs here with the
// service role. The caller is identified only by their own JWT — a user can
// therefore delete themselves and no one else. Removing the auth user cascades
// to user_profiles and profile_links via their `on delete cascade` FKs; the
// avatar object is cleaned up explicitly since storage has no such cascade.
//
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are injected into the edge runtime
// automatically — no manual secret configuration is required.

import { createClient } from "jsr:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json(405, { error: "Method not allowed" });

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return json(401, { error: "Missing authorization header" });

  const admin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );

  // Resolve the caller from their JWT; this is the only account we may delete.
  const jwt = authHeader.replace("Bearer ", "");
  const { data: userData, error: userErr } = await admin.auth.getUser(jwt);
  if (userErr || !userData.user) {
    return json(401, { error: "Invalid or expired session" });
  }
  const uid = userData.user.id;

  // Best-effort avatar cleanup — never block deletion on it.
  try {
    await admin.storage.from("avatars").remove([`${uid}/avatar`]);
  } catch (_) {
    // ignore
  }

  const { error: delErr } = await admin.auth.admin.deleteUser(uid);
  if (delErr) return json(500, { error: delErr.message });

  return json(200, { success: true });
});
