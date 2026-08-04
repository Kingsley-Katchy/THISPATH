"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useToasts } from "@/components/Toast";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const toasts = useToasts();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Chrome and password managers fill these inputs by writing straight to the
    // DOM, which does not fire React's onChange — so the state above can still
    // be empty while the fields visibly show the right values. Submitting that
    // state sends an empty email and Supabase answers "Invalid login
    // credentials", which reads as a wrong password. Take the DOM as the source
    // of truth and fall back to state only if the field is somehow absent.
    const fields = new FormData(e.currentTarget);
    const submittedEmail = (fields.get("email") as string | null)?.trim() || email.trim();
    const submittedPassword = (fields.get("password") as string | null) || password;

    if (!submittedEmail || !submittedPassword) {
      toasts.error("Please enter both your email and password.");
      return;
    }

    setLoading(true);

    try {
      await signIn(submittedEmail, submittedPassword);
      toasts.success("Login successful! Redirecting to dashboard...");
      setTimeout(() => router.push("/dashboard"), 1500);
    } catch (error: any) {
      toasts.error(error.message || "Failed to login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-md">
        <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-2xl p-8">
          <h1 className="text-3xl font-bold text-white mb-2 text-center">THISPATH</h1>
          <p className="text-white/70 text-center mb-8">Sign in to your account</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Password</label>
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition-all duration-200 shadow-lg shadow-primary/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-white/70 mb-4">Don't have an account?</p>
            <Link
              href="/signup"
              className="inline-block px-6 py-2 bg-primary/10 text-primary font-semibold rounded-lg border border-primary/30 hover:border-primary transition"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
