"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";

export function AdminLoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !data.ok) {
        setError(data.message || "Sign in failed.");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="mt-6">
      <label
        htmlFor="admin-password"
        className="mb-2 block font-display text-[0.64rem] uppercase tracking-[0.16em] text-white/50"
      >
        Password
      </label>
      <input
        id="admin-password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        className="w-full border border-white/15 bg-white/5 px-4 py-3 text-[0.95rem] text-white placeholder:text-white/30 focus:border-brand-yellow focus:outline-none"
        required
      />
      {error ? (
        <p className="mt-3 border-l-2 border-red-400 bg-red-500/10 px-3 py-2 text-[0.8rem] text-red-300" role="alert">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={loading}
        className="btn-primary mt-5 w-full disabled:opacity-70"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        Sign in
        {!loading ? <ArrowRight className="h-4 w-4" /> : null}
      </button>
      <p className="mt-4 text-[0.7rem] leading-relaxed text-white/30">
        Sessions expire after eight hours. Access is limited to authorised team
        members.
      </p>
    </form>
  );
}
