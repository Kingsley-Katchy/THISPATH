import type { ProfileData } from "@/components/PublicProfile";

/**
 * PLACEHOLDER DATA — not wired to Supabase yet.
 *
 * The public profile is the product's main surface and still renders this fixed
 * sample for every username. Replacing this with a `user_pages` query is the
 * next step; the component already takes its data entirely through props.
 */
export function demoProfile(username: string): ProfileData {
  return {
    username,
    bio: "Welcome to my link tree.",
    profileColor: "#FF6B6B",
    accentColor: "#4ECDC4",
    links: [
      {
        id: 1,
        title: "Visit My Website",
        url: "https://example.com",
        icon: "mdi:web",
        type: "link",
        clicks: 42,
        active: true,
        color: "#3B82F6",
      },
      {
        id: 2,
        title: "Follow on Instagram",
        url: "https://instagram.com",
        icon: "mdi:instagram",
        type: "social",
        clicks: 128,
        active: true,
        color: "#E1306C",
      },
      {
        id: 3,
        title: "YouTube Channel",
        url: "https://youtube.com",
        icon: "mdi:youtube",
        type: "social",
        clicks: 87,
        active: true,
        color: "#FF0000",
      },
      {
        id: 4,
        title: "Email Me",
        url: "mailto:hello@example.com",
        icon: "mdi:email",
        type: "email",
        clicks: 15,
        active: true,
        color: "#7C3AED",
      },
    ],
  };
}
