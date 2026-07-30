import type { Metadata } from "next";
import PublicProfile from "@/components/PublicProfile";
import { demoProfile } from "@/lib/demo-profile";

type Params = { username: string };

// Server-rendered so link previews and search engines see real content. As a
// client component this page shipped an empty shell to every crawler.
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { username } = await params;
  const handle = decodeURIComponent(username).replace("@", "");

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

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { username } = await params;
  const handle = decodeURIComponent(username).replace("@", "") || "user";

  return <PublicProfile profile={demoProfile(handle)} />;
}
