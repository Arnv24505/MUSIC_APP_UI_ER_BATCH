"use client";

import { useLayoutEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setThemeMode } from "@/store/slices/themeSlice";
import type { ThemeMode } from "@/types/music";

const THEME_STORAGE_KEY = "pulsestream-theme";
type PersistedTheme = Exclude<ThemeMode, "custom">;

function isPersistedTheme(theme: string | null): theme is PersistedTheme {
  return theme === "light" || theme === "dark";
}

function readPersistedTheme(): PersistedTheme | null {
  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isPersistedTheme(storedTheme) ? storedTheme : null;
  } catch (error) {
    console.error("Unable to read the saved theme preference.", error);
    return null;
  }
}

function persistTheme(theme: PersistedTheme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.error("Unable to save the theme preference.", error);
  }
}

export function Navbar() {
  const dispatch = useAppDispatch();
  const { mode, accentColor } = useAppSelector((state) => state.theme);
  const hasReadTheme = useRef(false);
  const pendingTheme = useRef<PersistedTheme | null>(null);

  useLayoutEffect(() => {
    if (!hasReadTheme.current) {
      hasReadTheme.current = true;
      pendingTheme.current = readPersistedTheme();
    }

    const savedTheme = pendingTheme.current;
    if (savedTheme && savedTheme !== mode) {
      document.documentElement.dataset.theme = savedTheme;
      if (accentColor) {
        document.documentElement.style.setProperty("--accent", accentColor);
      } else {
        document.documentElement.style.removeProperty("--accent");
      }
      dispatch(setThemeMode(savedTheme));
      return;
    }

    pendingTheme.current = null;
    const activeTheme = mode === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = activeTheme;
    if (accentColor) {
      document.documentElement.style.setProperty("--accent", accentColor);
    } else {
      document.documentElement.style.removeProperty("--accent");
    }
    persistTheme(activeTheme);
  }, [mode, accentColor, dispatch]);

  const toggleTheme = () => {
    dispatch(setThemeMode(mode === "dark" ? "light" : "dark"));
  };

  return (
    <header className="h-14 shrink-0 border-b border-[var(--border)] bg-[var(--surface)] px-6 flex items-center justify-between">
      <p className="text-sm text-[var(--muted)]">
        Team Music Streaming App — Starter Workspace
      </p>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--hover)] transition-colors"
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