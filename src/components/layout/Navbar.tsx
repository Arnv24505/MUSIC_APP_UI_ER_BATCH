"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setAccentColor,
  setThemeMode,
  setThemePreferences,
} from "@/store/slices/themeSlice";
import type { ThemeMode } from "@/types/music";
import { ColourPicker } from "@/components/theme/ColourPicker";

const THEME_STORAGE_KEY = "pulsestream-theme";
type PersistedTheme = Exclude<ThemeMode, "custom">;

interface ThemePreferences {
  mode: PersistedTheme;
  accentColor: string | null;
}

function isPersistedTheme(theme: unknown): theme is PersistedTheme {
  return theme === "light" || theme === "dark";
}

function isHexColor(color: unknown): color is string {
  return typeof color === "string" && /^#[0-9a-fA-F]{6}$/.test(color);
}

function readThemePreferences(): ThemePreferences | null {
  try {
    const storedValue = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (!storedValue) return null;

    let parsedValue: unknown;
    try {
      parsedValue = JSON.parse(storedValue);
    } catch {
      return isPersistedTheme(storedValue)
        ? { mode: storedValue, accentColor: null }
        : null;
    }

    if (typeof parsedValue !== "object" || parsedValue === null) return null;

    const preferences = parsedValue as Record<string, unknown>;
    if (!isPersistedTheme(preferences.mode)) return null;

    return {
      mode: preferences.mode,
      accentColor: isHexColor(preferences.accentColor)
        ? preferences.accentColor
        : null,
    };
  } catch (error) {
    console.error("Unable to read the saved theme preference.", error);
    return null;
  }
}

function persistThemePreferences(preferences: ThemePreferences) {
  try {
    window.localStorage.setItem(
      THEME_STORAGE_KEY,
      JSON.stringify(preferences),
    );
  } catch (error) {
    console.error("Unable to save theme preferences.", error);
  }
}

export function Navbar() {
  const dispatch = useAppDispatch();
  const { mode, accentColor } = useAppSelector((state) => state.theme);
  const preferencesLoaded = useRef(false);
  const pendingPreferences = useRef<ThemePreferences | null>(null);

  useEffect(() => {
    if (preferencesLoaded.current) return;

    const savedPreferences = readThemePreferences();
    if (savedPreferences) {
      pendingPreferences.current = savedPreferences;
      persistThemePreferences(savedPreferences);
      dispatch(setThemePreferences(savedPreferences));
    }
    preferencesLoaded.current = true;
  }, [dispatch]);

  useLayoutEffect(() => {
    if (!preferencesLoaded.current) return;

    const pending = pendingPreferences.current;
    if (
      pending &&
      (pending.mode !== mode || pending.accentColor !== accentColor)
    ) {
      return;
    }

    pendingPreferences.current = null;
    const activeTheme: PersistedTheme = mode === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = activeTheme;
    if (accentColor) {
      document.documentElement.style.setProperty("--accent", accentColor);
    } else {
      document.documentElement.style.removeProperty("--accent");
    }
    persistThemePreferences({ mode: activeTheme, accentColor });
  }, [mode, accentColor]);

  const selectedAccentColor =
    accentColor ?? (mode === "light" ? "#4f46e5" : "#6366f1");

  const toggleTheme = () => {
    dispatch(setThemeMode(mode === "dark" ? "light" : "dark"));
  };

  return (
    <header className="h-14 shrink-0 border-b border-[var(--border)] bg-[var(--surface)] px-6 flex items-center justify-between">
      <p className="text-sm text-[var(--muted)]">
        Team Music Streaming App — Starter Workspace
      </p>

      <div className="flex items-center gap-3">
        <ColourPicker
          color={selectedAccentColor}
          onChange={(color) => dispatch(setAccentColor(color))}
        />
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
      </div>
    </header>
  );
}