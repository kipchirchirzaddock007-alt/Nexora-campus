"use client";

import { ArrowRight, BookOpen, CalendarDays, ClipboardList, Compass, MessageCircle, ShoppingBag, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import FeatureCard from "@/components/feature-card";
import SiteHeader from "@/components/site-header";
import TestimonialCard from "@/components/testimonial-card";
import { featureItems, testimonials } from "@/lib/marketing-data";

const featureIcons = [BookOpen, CalendarDays, MessageCircle, ShoppingBag, ClipboardList, Compass];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 pb-20 pt-10 sm:px-10 lg:px-12">
        <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-sky-300/20 bg-sky-300/10 px-4 py-2 text-sm font-medium text-sky-100 shadow-sm shadow-sky-500/10">
              <Sparkles className="h-4 w-4" />
              AI-powered operating system for modern campuses
            </div>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Nexora Campus: The AI-Powered University Operating System.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                A futuristic student experience built for African universities that blends AI tutoring, course communities, assignments, and campus services in one premium workspace.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href="/sign-up" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-7 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110">
                Get started
              </Link>
              <a href="#features" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 py-3 text-base font-semibold text-white transition hover:border-white/20 hover:bg-white/10">
                Explore features
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-slate-900/80 p-5 text-white shadow-[0_30px_80px_-50px_rgba(30,58,138,0.85)]">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Smart campus</p>
                <p className="mt-3 text-3xl font-semibold">24/7 learning support</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5 text-white shadow-[0_30px_80px_-50px_rgba(168,85,247,0.3)]">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">AI assistant</p>
                <p className="mt-3 text-3xl font-semibold">Fast concept help</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5 text-white shadow-[0_30px_80px_-50px_rgba(14,165,233,0.25)]">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Campus life</p>
                <p className="mt-3 text-3xl font-semibold">Marketplace & groups</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative overflow-hidden rounded-[40px] border border-white/10 bg-slate-900/80 p-6 shadow-[0_40px_120px_-80px_rgba(56,189,248,0.7)] sm:p-8"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(96,165,250,0.12),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.1),_transparent_24%)]" />
            <div className="relative grid gap-5">
              <div className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6 shadow-2xl shadow-slate-950/30">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Dashboard preview</p>
                    <h2 className="mt-3 text-2xl font-semibold text-white">Your campus command center</h2>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-3xl bg-slate-900/90 px-4 py-2 text-sm text-slate-300">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Live
                  </div>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-900/80 p-4">
                    <p className="text-sm text-slate-400">Next class</p>
                    <p className="mt-3 text-lg font-semibold text-white">AI Foundations</p>
                    <p className="mt-2 text-sm text-slate-300">09:00 AM • Block B</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/80 p-4">
                    <p className="text-sm text-slate-400">Assignment due</p>
                    <p className="mt-3 text-lg font-semibold text-white">Database Systems Report</p>
                    <p className="mt-2 text-sm text-slate-300">Due today</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">AI Assistant</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">Nexa</h3>
                  </div>
                  <Sparkles className="h-6 w-6 text-sky-300" />
                </div>
                <div className="mt-5 space-y-4">
                  <div className="rounded-3xl bg-slate-900/85 p-4 text-sm text-slate-300">
                    “Summarize last week’s lecture notes with highlights, exam questions, and reading gaps.”
                  </div>
                  <div className="rounded-3xl bg-slate-900/85 p-4 text-sm text-slate-300">
                    “Create a short quiz for the next topic and identify the three hardest concepts.”
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="features" className="mt-20 space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Platform features</p>
            <h2 className="text-4xl font-semibold text-white">Everything a modern student needs in one intelligent interface.</h2>
            <p className="text-lg leading-8 text-slate-300">From AI tutoring to collaboration hubs, Nexora Campus blends productivity and campus life into a single premium experience.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {featureItems.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                icon={featureIcons[index]}
              />
            ))}
          </div>
        </section>

        <section id="ai-showcase" className="mt-24 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">AI showcase</p>
            <h2 className="text-4xl font-semibold text-white">A study assistant that thinks like your smartest cohort.</h2>
            <p className="max-w-xl text-lg leading-8 text-slate-300">Nexa is built to summarize notes, generate quizzes, and explain complex concepts in plain language. It is designed to make campus learning faster and more meaningful.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: "Summarizes notes", description: "Turn dense lectures into concise study cards instantly." },
                { title: "Generates quizzes", description: "Practice with AI-generated questions tailored to your course." },
                { title: "Explains concepts", description: "Get plain-language answers for hard ideas and formulas." },
                { title: "Tracks progress", description: "See strengths, weaknesses, and next actions in one view." },
              ].map((item) => (
                <div key={item.title} className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 transition hover:-translate-y-1 hover:bg-slate-950/90">
                  <p className="text-base font-semibold text-white">{item.title}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[36px] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40">
            <div className="rounded-[32px] bg-slate-950/80 p-5 ring-1 ring-white/10">
              <div className="flex items-center justify-between text-slate-300">
                <p className="text-sm font-medium">Nexa Assistant</p>
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-800/90 px-3 py-1 text-xs uppercase tracking-[0.24em] text-sky-300">AI</div>
              </div>
              <div className="mt-5 space-y-5">
                {[
                  "Summarize the week’s lecture notes.",
                  "Create a 5-question quiz for the next chapter.",
                  "Explain the hardest concept in simple terms.",
                ].map((message) => (
                  <div key={message} className="rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-300 shadow-sm shadow-slate-950/10">
                    {message}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="mt-24">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Testimonials</p>
              <h2 className="text-4xl font-semibold text-white">Trusted by students and campus teams across Africa.</h2>
            </div>
            <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15">
              Explore the dashboard <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </section>

        <footer className="mt-24 border-t border-white/10 pt-10 text-slate-400">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-xl font-semibold text-white">Nexora Campus</p>
              <p className="mt-2 max-w-xl text-sm text-slate-500">A modern university operating system powered by AI, designed for premium campus experiences.</p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-400">
              <a href="#features" className="transition hover:text-white">Features</a>
              <a href="#ai-showcase" className="transition hover:text-white">AI Showcase</a>
              <Link href="/sign-in" className="transition hover:text-white">Sign In</Link>
              <Link href="/sign-up" className="transition hover:text-white">Get Started</Link>
            </div>
          </div>
          <p className="mt-8 text-xs text-slate-500">© 2026 Nexora Campus. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
