"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase, User, UserProfile } from "@/lib/supabase";
import type { AuthSession } from "@supabase/supabase-js";

interface AuthContextType {
  user: User | null;
  session: AuthSession | null;
  profile: UserProfile | null;
  loading: boolean;
  /** Resolves true when the account still needs an emailed confirmation link. */
  signUp: (email: string, password: string, businessName: string, phone: string, industry: string, address: string) => Promise<{ needsEmailConfirmation: boolean }>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const isSupabaseConfigured =
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

// A network failure can mean missing config, a paused/deleted project, or the
// user simply being offline. Only claim "not configured" when that is actually
// true; otherwise report it as what it is so the real cause stays visible.
function describeAuthError(err: any): Error {
  const message = String(err?.message ?? "");
  const isNetworkFailure =
    message.includes("Failed to fetch") ||
    message.includes("NetworkError") ||
    message.toLowerCase().includes("network");

  if (!isNetworkFailure) {
    return err;
  }

  if (!isSupabaseConfigured) {
    return new Error(
      "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local."
    );
  }

  return new Error(
    "Could not reach the authentication server. Check your connection, or confirm the Supabase project is still active."
  );
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        // Get current session
        const { data } = await supabase.auth.getSession();
        setSession(data.session);
        
        if (data.session?.user) {
          setUser(data.session.user as User);
          // Fetch user profile
          const { data: profileData } = await supabase
            .from("user_profiles")
            .select("*")
            .eq("user_id", data.session.user.id)
            .maybeSingle();
          
          if (profileData) {
            setProfile(profileData as UserProfile);
          }
        }
      } catch (error) {
        console.error("Auth initialization error:", error);
      } finally {
        setLoading(false);
      }
    };

    initAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session);
        
        if (session?.user) {
          setUser(session.user as User);
          
          // Fetch user profile
          const { data: profileData } = await supabase
            .from("user_profiles")
            .select("*")
            .eq("user_id", session.user.id)
            .maybeSingle();
          
          if (profileData) {
            setProfile(profileData as UserProfile);
          }
        } else {
          setUser(null);
          setProfile(null);
        }
      }
    );

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const signUp = async (
    email: string,
    password: string,
    businessName: string,
    phone: string,
    industry: string,
    address: string
  ) => {
    try {
      // The profile row is created by the on_auth_user_created trigger, which
      // reads these fields back out of raw_user_meta_data.
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: businessName,
            business_name: businessName,
            industry,
            address,
            phone,
          },
        },
      });

      if (error) throw error;

      // With "Confirm email" off, Supabase returns a live session and the user
      // is already signed in. With it on, session is null and they must click
      // the emailed link first. Report which happened rather than assuming.
      return { needsEmailConfirmation: data.session === null };
    } catch (err: any) {
      throw describeAuthError(err);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
    } catch (err: any) {
      throw describeAuthError(err);
    }
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) throw new Error("No user logged in");

    const { error } = await supabase
      .from("user_profiles")
      .update(updates)
      .eq("user_id", user.id);

    if (error) throw error;

    setProfile((prev) => (prev ? { ...prev, ...updates } : null));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        loading,
        signUp,
        signIn,
        signOut,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
