"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { supabase } from "@/lib/supabase";

export interface ProfileLink {
  id: string;
  title: string;
  url: string;
  icon: string;
  type: "link" | "email" | "phone" | "social";
  active: boolean;
  color?: string;
}

export interface ProfileData {
  username: string;
  displayName?: string | null;
  bio: string;
  avatarUrl?: string | null;
  profileColor: string;
  accentColor: string;
  links: ProfileLink[];
}

/**
 * WCAG relative luminance, used to decide whether a user-chosen button colour
 * needs black or white text. Hardcoding white text meant a light brand colour
 * produced unreadable buttons.
 */
function readableTextOn(hex: string): string {
  const normalized = hex.replace("#", "");
  const full =
    normalized.length === 3
      ? normalized
          .split("")
          .map((c) => c + c)
          .join("")
      : normalized;

  if (full.length !== 6) return "#FFFFFF";

  const channel = (value: number) => {
    const s = value / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };

  const r = channel(parseInt(full.slice(0, 2), 16));
  const g = channel(parseInt(full.slice(2, 4), 16));
  const b = channel(parseInt(full.slice(4, 6), 16));
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;

  // Contrast against white vs black; pick whichever clears the wider margin.
  return (1.05) / (luminance + 0.05) >= (luminance + 0.05) / 0.05
    ? "#FFFFFF"
    : "#0F172A";
}

/** mailto:/tel: need to stay same-tab; everything else opens in a new tab. */
function hrefFor(link: ProfileLink): string {
  if (link.type === "email") {
    return link.url.startsWith("mailto:") ? link.url : `mailto:${link.url}`;
  }
  if (link.type === "phone") {
    return link.url.startsWith("tel:") ? link.url : `tel:${link.url}`;
  }
  return link.url;
}

export default function PublicProfile({ profile }: { profile: ProfileData }) {
  const [copied, setCopied] = useState(false);
  const activeLinks = profile.links.filter((l) => l.active);
  const headerText = readableTextOn(profile.profileColor);

  // Fire-and-forget: the counter must never delay or block the navigation the
  // visitor actually asked for, and a failed count is not worth surfacing.
  const recordClick = (linkId: string) => {
    void supabase.rpc("record_link_click", { link_id: linkId }).then(
      () => undefined,
      () => undefined
    );
  };

  const share = async () => {
    const url = window.location.href;
    const title = `@${profile.username} on THISPATH`;

    // Native share sheet is the expected affordance on mobile, which is where
    // an NFC tap lands the visitor. Clipboard is the desktop fallback.
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User dismissed the sheet — fall through to copying.
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (insecure context or denied permission).
    }
  };

  return (
    <div
      className="min-h-dvh px-4 py-12"
      style={{
        background: `linear-gradient(135deg, ${profile.profileColor}20 0%, ${profile.accentColor}20 100%)`,
      }}
    >
      <main id="main" className="mx-auto w-full max-w-md">
        <header
          className="mb-8 rounded-2xl p-8 text-center shadow-2xl"
          style={{ backgroundColor: profile.profileColor, color: headerText }}
        >
          <div
            className="mx-auto mb-6 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full"
            style={{ backgroundColor: `${headerText}26` }}
          >
            {profile.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.avatarUrl}
                alt={profile.displayName || `@${profile.username}`}
                className="h-full w-full object-cover"
              />
            ) : profile.displayName ? (
              <span className="text-3xl font-bold uppercase">
                {profile.displayName.trim().charAt(0)}
              </span>
            ) : (
              <Icon icon="mdi:account" width={48} height={48} />
            )}
          </div>

          <h1 className="break-words text-3xl font-bold">
            {profile.displayName || `@${profile.username}`}
          </h1>
          {profile.displayName && (
            <p className="mb-2 text-sm opacity-70">@{profile.username}</p>
          )}

          {profile.bio && (
            <p className="mb-6 leading-relaxed opacity-90">{profile.bio}</p>
          )}

          <button
            type="button"
            onClick={share}
            className="tap-target inline-flex items-center gap-2 rounded-lg px-4 py-2.5 font-medium transition hover:opacity-80 focus-visible:ring-offset-0"
            style={{ backgroundColor: `${headerText}26` }}
          >
            <Icon icon="mdi:share-variant" width={20} height={20} />
            <span>{copied ? "Link copied" : "Share"}</span>
          </button>

          {/* Announced to screen readers without stealing focus. */}
          <span aria-live="polite" className="sr-only">
            {copied ? "Profile link copied to clipboard" : ""}
          </span>
        </header>

        <nav aria-label={`Links from ${profile.username}`}>
          {activeLinks.length === 0 ? (
            <div className="rounded-xl bg-card p-8 text-center shadow-lg">
              <Icon
                icon="mdi:link-variant-off"
                width={32}
                height={32}
                className="mx-auto mb-3 text-muted-foreground"
              />
              <p className="font-medium text-card-foreground">No links yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                This profile hasn&apos;t added any links.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {activeLinks.map((link, index) => {
                const bg = link.color || "#3B82F6";
                const fg = readableTextOn(bg);
                const external = link.type !== "email" && link.type !== "phone";

                return (
                  <li key={link.id}>
                    {/* A real anchor, not a button: middle-click, right-click,
                        "open in new tab" and crawlers all work. */}
                    <a
                      href={hrefFor(link)}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      onClick={() => recordClick(link.id)}
                      onAuxClick={() => recordClick(link.id)}
                      className="group flex min-h-[56px] w-full items-center gap-3 rounded-xl px-4 py-3.5 font-semibold shadow-lg transition duration-200 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 motion-reduce:hover:translate-y-0"
                      style={{
                        backgroundColor: bg,
                        color: fg,
                        animationDelay: `${index * 40}ms`,
                      }}
                    >
                      <Icon icon={link.icon} width={24} height={24} />
                      <span className="flex-1 text-left">{link.title}</span>
                      {external && (
                        <Icon
                          icon="mdi:arrow-top-right"
                          width={18}
                          height={18}
                          className="opacity-0 transition group-hover:opacity-70 group-focus-visible:opacity-70"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </nav>

        <footer className="mt-10 text-center">
          <p className="text-sm text-muted-foreground">
            Powered by{" "}
            <span className="font-semibold text-foreground">THISPATH</span>
          </p>
        </footer>
      </main>
    </div>
  );
}
