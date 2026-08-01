import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PublicProfile from "@/components/PublicProfile";
import { getPublicProfile } from "@/lib/supabase-server";

type Params = { slug: string[] };

// Catch-all vanity handles: /@alice and /alice both land here. Everything is
// shared with app/profile/[username] via the PublicProfile component — these
// two routes used to be byte-identical 190-line copies of each other.
//
// A single segment only: /alice/extra is a 404, not a profile.
function handleFrom(slug: string[] | undefined): string | null {
  if (!slug || slug.length !== 1) return null;
  return decodeURIComponent(slug[0]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const handle = handleFrom(slug);
  const profile = handle ? await getPublicProfile(handle) : null;

  if (!profile) return { title: "Profile not found" };

  const name = profile.displayName || `@${profile.username}`;
  const description = profile.bio || `Every link from @${profile.username}, one tap away.`;

  return {
    title: name,
    description,
    alternates: { canonical: `/@${profile.username}` },
    openGraph: {
      title: `${name} on THISPATH`,
      description,
      type: "profile",
      url: `/@${profile.username}`,
    },
  };
}

export default async function VanityProfilePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const handle = handleFrom(slug);
  const profile = handle ? await getPublicProfile(handle) : null;

  if (!profile) notFound();

  return <PublicProfile profile={profile} />;
}
