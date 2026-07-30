import type { Metadata } from "next";
import PublicProfile from "@/components/PublicProfile";
import { demoProfile } from "@/lib/demo-profile";

type Params = { slug: string[] };

// Catch-all vanity handles: /@alice and /alice both land here. Everything is
// shared with app/profile/[username] via the PublicProfile component — these
// two routes used to be byte-identical 190-line copies of each other.
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const handle = decodeURIComponent(slug?.[0] ?? "").replace("@", "");

  return {
    title: `@${handle}`,
    description: `Every link from @${handle}, one tap away.`,
    openGraph: {
      title: `@${handle} on THISPATH`,
      description: `Every link from @${handle}, one tap away.`,
      type: "profile",
    },
  };
}

export default async function VanityProfilePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const handle = decodeURIComponent(slug?.[0] ?? "").replace("@", "") || "user";

  return <PublicProfile profile={demoProfile(handle)} />;
}
