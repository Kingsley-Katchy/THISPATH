"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase, User, UserProfile } from "@/lib/supabase";
import type { AuthSession } from "@supabase/supabase-js";

interface AuthContextType {
  user: User | null;
  session: AuthSession | null;
  profile: UserProfile | null;
  loading: boolean;
  signUp: (email: string, password: string, businessName: string, phone: string, industry: string, address: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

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
            .single();
          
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
            .single();
          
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
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: businessName,
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        // Create user profile
        const { error: profileError } = await supabase.from("user_profiles").insert({
          user_id: data.user.id,
          business_name: businessName,
          industry,
          address,
          phone,
        });

        if (profileError) throw profileError;
      }
    } catch (err: any) {
      // Check if it's a Supabase connection error
      if (err.message?.includes("Failed to fetch") || err.message?.includes("network")) {
        throw new Error(
          "Supabase is not configured. Please add your Supabase URL and Anon Key to .env.local"
        );
      }
      throw err;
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
      // Check if it's a Supabase connection error
      if (err.message?.includes("Failed to fetch") || err.message?.includes("network")) {
        throw new Error(
          "Supabase is not configured. Please add your Supabase URL and Anon Key to .env.local"
        );
      }
      throw err;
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
