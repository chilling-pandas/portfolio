"use client";

import { useEffect, useState } from "react";

type ThemeMode = "dark" | "pastel";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    if (saved === "pastel" || saved === "dark") {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "pastel" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("portfolio-theme", next);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch color theme"
      title={theme === "dark" ? "Switch to Pastel Painting" : "Switch to Dark Emerald"}
      className={`inline-flex items-center gap-2 rounded-lg border border-line bg-panel px-3 py-1.5 text-xs font-medium text-text transition hover:border-accent ${className}`}
    >
      <span
        className="h-2.5 w-2.5 rounded-full border border-black/15"
        style={{
          background:
            theme === "dark"
              ? "linear-gradient(135deg, #f0b8a0, #98bcd8)"
              : "#10b981",
        }}
        aria-hidden
      />
      <span>{theme === "dark" ? "Pastel Mode" : "Dark Mode"}</span>
    </button>
  );
}