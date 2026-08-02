import { createClient } from "@supabase/supabase-js";

// Get from environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type User = {
  id: string;
  email: string;
  user_metadata?: {
    full_name?: string;
    avatar_url?: string;
  };
};

export type UserProfile = {
  id: string;
  user_id: string;
  business_name: string;
  industry: string;
  address: string;
  phone: string;
  avatar_url?: string;
  // Link-in-bio surface. username is null until the owner claims a handle, and
  // a profile stays invisible to visitors until is_published flips.
  username: string | null;
  bio: string;
  profile_color: string;
  accent_color: string;
  is_published: boolean;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
};

export type SiteSettings = {
  id: number;
  card_prices: {
    standard: { name: string; price: number; description: string };
    premium: { name: string; price: number; description: string };
    enterprise: { name: string; price: number; description: string };
  };
  paystack_public_key: string;
  paystack_enabled: boolean;
  updated_at: string;
};

export type LinkType = "link" | "email" | "phone" | "social";

export type ProfileLinkRow = {
  id: string;
  user_id: string;
  title: string;
  url: string;
  icon: string;
  type: LinkType;
  color: string;
  position: number;
  active: boolean;
  clicks: number;
  created_at: string;
  updated_at: string;
};

export type CardOrder = {
  id: string;
  user_id: string;
  product: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
  tax: number;
  total: number;
  status: "pending" | "processing" | "completed" | "cancelled";
  created_at: string;
  updated_at: string;
};

export type UserPage = {
  id: string;
  user_id: string;
  title: string;
  slug: string;
  content: string;
  published: boolean;
  created_at: string;
  updated_at: string;
};
