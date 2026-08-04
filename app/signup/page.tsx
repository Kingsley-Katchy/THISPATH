"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useToasts } from "@/components/Toast";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const { signUp } = useAuth();
  const toasts = useToasts();
  
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    businessName: "",
    phone: "",
    industry: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    // Browsers and password managers autofill by writing to the DOM without
    // firing onChange, so formData above can lag behind what the user sees.
    // Read the form itself and let anything it supplies win.
    const submitted = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const values = { ...formData };
    for (const key of Object.keys(values) as (keyof typeof values)[]) {
      if (typeof submitted[key] === "string" && submitted[key] !== "") {
        values[key] = submitted[key];
      }
    }

    try {
      // Validation
      if (values.password !== values.confirmPassword) {
        throw new Error("Passwords do not match");
      }

      if (values.password.length < 6) {
        throw new Error("Password must be at least 6 characters");
      }

      if (!values.businessName || !values.phone || !values.industry || !values.address) {
        throw new Error("Please fill in all fields");
      }

      const { needsEmailConfirmation } = await signUp(
        values.email,
        values.password,
        values.businessName,
        values.phone,
        values.industry,
        values.address
      );

      // Email confirmation is currently off, so signUp returns a live session
      // and sending them to /login would make them type their password again.
      // Still handles the confirmation-on case, in case it gets re-enabled.
      if (needsEmailConfirmation) {
        toasts.success("Account created. Check your email to confirm it.");
        router.push("/login");
      } else {
        toasts.success("Account created. Welcome aboard.");
        router.push("/dashboard");
      }
    } catch (error: any) {
      toasts.error(error.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-md">
        <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-2xl p-8">
          <h1 className="text-3xl font-bold text-white mb-2 text-center">THISCORP</h1>
          <p className="text-white/70 text-center mb-8">Create your business account</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Business Name</label>
              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                placeholder="Your Business"
                required
                className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                required
                className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Industry</label>
              <select
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white focus:border-primary outline-none transition"
              >
                <option value="">Select Industry</option>
                <option value="retail">Retail</option>
                <option value="tech">Technology</option>
                <option value="healthcare">Healthcare</option>
                <option value="finance">Finance</option>
                <option value="logistics">Logistics</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Your business address"
                required
                className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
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
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-white/70 mb-4">Already have an account?</p>
            <Link
              href="/login"
              className="inline-block px-6 py-2 bg-primary/10 text-primary font-semibold rounded-lg border border-primary/30 hover:border-primary transition"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
