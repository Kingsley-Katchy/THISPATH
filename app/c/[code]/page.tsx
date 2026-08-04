import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { resolveCardHandle } from "@/lib/supabase-server";

type Params = { code: string };

// The stable card URL. A tapped card lands here; we look up whichever handle the
// owner currently publishes and forward to it. The card's printed code never
// changes, so the owner can rename their handle without reprinting anything.
export const metadata: Metadata = {
  title: "THISCORP card",
  robots: { index: false },
};

export default async function CardPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { code } = await params;
  const handle = await resolveCardHandle(code);

  if (handle) redirect(`/@${handle}`);

  // Known-but-unlinked, unpublished, or unknown code — all land here so a tap on
  // a fresh card gives the owner an obvious next step instead of a raw 404.
  return (
    <main
      id="main"
      className="flex min-h-dvh flex-col items-center justify-center bg-gray-950 px-6 text-center text-white"
    >
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/5 p-8">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-primary">
          <span className="text-2xl">🔗</span>
        </div>
        <h1 className="mb-2 text-2xl font-bold">This card isn&apos;t linked yet</h1>
        <p className="mb-6 text-sm text-white/70">
          Card <span className="font-mono text-white">{code}</span> hasn&apos;t
          been connected to a THISCORP page — or that page isn&apos;t published.
        </p>
        <Link
          href="/dashboard/link-card"
          className="mb-3 block rounded-lg bg-primary px-6 py-3 font-semibold text-black transition hover:bg-primary/90"
        >
          Link this card
        </Link>
        <Link
          href="/signup"
          className="block rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
        >
          Create a THISCORP page
        </Link>
      </div>
    </main>
  );
}
