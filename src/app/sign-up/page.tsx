"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { signUp } from "@/lib/auth-service";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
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

    const result = await signUp(name, email, password);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (result.token) {
      window.localStorage.setItem("nexora_token", result.token);
      setMessage("Account created! Redirecting to your dashboard...");
      setTimeout(() => router.push("/dashboard"), 1500);
      return;
    }

    setError("Unexpected server response. Please try again.");
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.24),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(56,189,248,0.16),_transparent_30%),#020617] text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-12 sm:px-10 lg:px-12">
        <div className="grid gap-10 rounded-[40px] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/40 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
          <section className="space-y-6">
            <div className="inline-flex rounded-3xl bg-violet-500/10 px-4 py-2 text-sm text-violet-200 ring-1 ring-violet-500/20">
              Begin your smarter campus journey
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-white">Create your Nexora Campus account</h1>
              <p className="max-w-xl text-slate-300">Join the AI-first university operating system built for modern African campuses. Secure, polished, and instantly useful.</p>
            </div>
            <div className="space-y-4 rounded-[32px] bg-slate-900/80 p-6 ring-1 ring-white/10">
              <p className="font-semibold text-white">Campus-ready features right away</p>
              <ul className="space-y-3 text-slate-300">
                <li>• Live timetable updates and AI study paths.</li>
                <li>• Group collaboration and marketplace access.</li>
                <li>• Assignment tracking with smart alerts.</li>
              </ul>
            </div>
          </section>

          <section className="rounded-[32px] bg-slate-950/95 p-8 ring-1 ring-white/10 shadow-lg shadow-slate-950/30">
            <div className="mb-8 space-y-3">
              <h2 className="text-3xl font-semibold text-white">Get started in seconds</h2>
              <p className="text-sm text-slate-400">Sign up as a student and unlock your AI campus dashboard.</p>
            </div>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <label className="block space-y-2 text-sm">
                <span className="text-slate-300">Full name</span>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  type="text"
                  placeholder="Ada Onye"
                  required
                  className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/20"
                />
              </label>
              <label className="block space-y-2 text-sm">
                <span className="text-slate-300">University email</span>
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  type="email"
                  placeholder="you@campus.edu"
                  required
                  className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/20"
                />
              </label>
              <label className="block space-y-2 text-sm">
                <span className="text-slate-300">Password</span>
                <input
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  type="password"
                  placeholder="Create a password"
                  required
                  className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/20"
                />
              </label>
              {error ? <p className="rounded-3xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{error}</p> : null}
              {message ? <p className="rounded-3xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{message}</p> : null}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-3xl bg-gradient-to-r from-sky-500 to-indigo-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating account…" : "Create account"}
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-slate-400">
              Already have an account?{' '}
              <Link href="/sign-in" className="font-semibold text-white transition hover:text-slate-100">
                Sign in
              </Link>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
