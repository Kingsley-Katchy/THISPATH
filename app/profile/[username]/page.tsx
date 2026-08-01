import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PublicProfile from "@/components/PublicProfile";
import { getPublicProfile } from "@/lib/supabase-server";

type Params = { username: string };

// Server-rendered so link previews and search engines see real content. As a
// client component this page shipped an empty shell to every crawler.
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { username } = await params;
  const profile = await getPublicProfile(decodeURIComponent(username));

  if (!profile) return { title: "Profile not found" };

  const name = profile.displayName || `@${profile.username}`;
  const description = profile.bio || `Every link from @${profile.username}, one tap away.`;

  return {
    title: name,
    description,
    // /@handle and /profile/handle render the same page; point both at the
    // short form so search engines don't treat it as duplicate content.
    alternates: { canonical: `/@${profile.username}` },
    openGraph: {
      title: `${name} on THISPATH`,
      description,
      type: "profile",
      url: `/@${profile.username}`,
    },
  };
}

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { username } = await params;
  const profile = await getPublicProfile(decodeURIComponent(username));

  if (!profile) notFound();

  return <PublicProfile profile={profile} />;
}
