"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [mode, setMode] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const stored = localStorage.getItem("nexora-theme") as "light" | "dark" | null;
    const initial = stored || "dark";
    setMode(initial);
  }, []);

  const toggleTheme = () => {
    const nextMode = mode === "dark" ? "light" : "dark";
    setMode(nextMode);
    document.documentElement.classList.toggle("dark", nextMode === "dark");
    localStorage.setItem("nexora-theme", nextMode);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-slate-100 transition hover:border-white/20 hover:bg-white/15 focus:outline-none"
      aria-label="Toggle dark mode"
    >
      {mode === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
