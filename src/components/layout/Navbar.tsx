"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setThemeMode } from "@/store/slices/themeSlice";

export function Navbar() {
  const dispatch = useAppDispatch();
  const { mode, accentColor } = useAppSelector((state) => state.theme);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.setProperty("--accent", accentColor);
  }, [mode, accentColor]);

  const toggleTheme = () => {
    dispatch(setThemeMode(mode === "dark" ? "light" : "dark"));
  };

  return (
    <header className="h-14 shrink-0 border-b border-white/10 bg-[var(--surface)] px-6 flex items-center justify-between">
      <p className="text-sm text-[var(--muted)]">
        Team Music Streaming App — Starter Workspace
      </p>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium hover:bg-white/5 transition-colors"
      >
        {mode === "dark" ? (
          <>
            <Sun className="h-4 w-4" />
            <span>Light</span>
          </>
        ) : (
          <>
            <Moon className="h-4 w-4" />
            <span>Dark</span>
          </>
        )}
      </button>
    </header>
  );
}