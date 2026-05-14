"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { signIn } from "@/lib/auth-service";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    const result = await signIn(email, password);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (result.token) {
      window.localStorage.setItem("nexora_token", result.token);
      setMessage("Welcome back! Redirecting to your dashboard...");
      router.push("/dashboard");
      return;
    }

    setError("Unexpected server response. Please try again.");
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.15),_transparent_30%),#030712] text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-12 sm:px-10 lg:px-12">
        <div className="grid gap-10 rounded-[40px] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/40 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
          <section className="space-y-6">
            <div className="inline-flex rounded-3xl bg-indigo-500/10 px-4 py-2 text-sm text-indigo-200 ring-1 ring-indigo-500/20">
              Nexora Campus • AI-powered education
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-white">Sign in to your campus hub</h1>
              <p className="max-w-xl text-slate-300">Access study tools, live schedules, AI assistance and campus collaboration from a single premium dashboard.</p>
            </div>
            <div className="space-y-4 rounded-[32px] bg-slate-900/80 p-6 ring-1 ring-white/10">
              <p className="font-semibold text-white">Why students love Nexora Campus</p>
              <ul className="space-y-3 text-slate-300">
                <li>• Instant AI summaries for lectures and assignments.</li>
                <li>• Smooth calendar sync and deadline tracking.</li>
                <li>• Campus marketplace and career acceleration built in.</li>
              </ul>
            </div>
          </section>

          <section className="rounded-[32px] bg-slate-950/95 p-8 ring-1 ring-white/10 shadow-lg shadow-slate-950/30">
            <div className="mb-8 space-y-3">
              <h2 className="text-3xl font-semibold text-white">Welcome back</h2>
              <p className="text-sm text-slate-400">Enter your credentials to continue your learning journey.</p>
            </div>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <label className="block space-y-2 text-sm">
                <span className="text-slate-300">University email</span>
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  type="email"
                  placeholder="you@campus.edu"
                  required
                  className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20"
                />
              </label>
              <label className="block space-y-2 text-sm">
                <span className="text-slate-300">Password</span>
                <input
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  type="password"
                  placeholder="••••••••"
                  required
                  className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20"
                />
              </label>
              <div className="flex items-center justify-between text-sm text-slate-400">
                <label className="inline-flex items-center gap-2">
                  <input type="checkbox" className="h-4 w-4 rounded border-white/10 bg-slate-900 text-sky-400 focus:ring-sky-400/50" />
                  Remember me
                </label>
                <Link href="/forgot-password" className="font-semibold text-slate-100 transition hover:text-white">
                  Forgot password?
                </Link>
              </div>
              {error ? <p className="rounded-3xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{error}</p> : null}
              {message ? <p className="rounded-3xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{message}</p> : null}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-3xl bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in…" : "Sign in"}
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-slate-400">
              New to Nexora Campus?{' '}
              <Link href="/sign-up" className="font-semibold text-white transition hover:text-slate-100">
                Create an account
              </Link>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
