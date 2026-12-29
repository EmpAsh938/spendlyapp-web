"use client";

import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "spendly-theme";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {
      // Storage can be blocked by the browser. The theme still changes for this page.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch between light and dark theme"
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:border-brand/40 hover:bg-brand-soft"
    >
      <Sun className="hidden h-4.5 w-4.5 dark:block" aria-hidden />
      <Moon className="block h-4.5 w-4.5 dark:hidden" aria-hidden />
    </button>
  );
}
