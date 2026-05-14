"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { forgotPassword } from "@/lib/auth-service";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    const result = await forgotPassword(email);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    setMessage(result.message || "If this email exists, a reset link has been sent.");
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_center,_rgba(99,102,241,0.14),_transparent_24%),radial-gradient(circle_at_top_right,_rgba(79,70,229,0.16),_transparent_28%),#020617] text-white">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-12 sm:px-10 lg:px-12">
        <div className="rounded-[40px] border border-white/10 bg-slate-950/85 p-10 shadow-2xl shadow-slate-950/40 sm:p-12">
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/90">Password recovery</p>
            <h1 className="text-4xl font-semibold tracking-tight text-white">Reset your access</h1>
            <p className="text-slate-300">Enter the email address associated with your account and we’ll send instructions to reset your password.</p>
          </div>
          <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
            <label className="block space-y-2 text-sm text-slate-200">
              <span>Email address</span>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                placeholder="you@campus.edu"
                required
                className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20"
              />
            </label>
            {error ? <p className="rounded-3xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{error}</p> : null}
            {message ? <p className="rounded-3xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{message}</p> : null}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-3xl bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Sending link…" : "Send reset link"}
            </button>
          </form>
          <p className="mt-8 text-center text-sm text-slate-400">
            Remembered your password?{' '}
            <Link href="/sign-in" className="font-semibold text-white transition hover:text-slate-100">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
