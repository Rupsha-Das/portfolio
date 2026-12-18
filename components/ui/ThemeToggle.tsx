"use client";

import { useEffect, useState } from "react";
import { Moon, Sparkles, Sun } from "lucide-react";
import { THEME_QUIP_EVENT, type ThemeQuipDetail } from "@/components/studio/portrait-config";

export type ThemeId = "light" | "dark" | "anime";

const ORDER: ThemeId[] = ["light", "dark", "anime"];

const LABELS: Record<ThemeId, string> = {
  light: "Editorial",
  dark: "Dark",
  anime: "Anime",
};

const ICONS: Record<ThemeId, typeof Sun> = {
  light: Sun,
  dark: Moon,
  anime: Sparkles,
};

function themeFromDataset(): ThemeId {
  const t = document.documentElement.dataset.theme;
  return t === "dark" || t === "anime" ? t : "light";
}

/**
 * ThemeToggle — cycles Editorial → Dark → Anime and stays visually clean.
 * Character dialogue lives exclusively in the portrait bubble:
 * this component dispatches a lightweight theme signal and renders
 * no message UI of its own.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeId>("light");

  useEffect(() => {
    const sync = () => setTheme(themeFromDataset());
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);

  const next: ThemeId = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length];
  const Icon = ICONS[theme];

  const toggle = () => {
    const current = themeFromDataset();
    const upcoming = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];
    document.documentElement.dataset.theme = upcoming;
    try {
      localStorage.setItem("studio-theme", upcoming);
    } catch {
      /* private mode — theme just won't persist */
    }

    // Notify the portrait so it can speak once, in its own bubble.
    window.dispatchEvent(
      new CustomEvent<ThemeQuipDetail>(THEME_QUIP_EVENT, { detail: { theme: upcoming } })
    );
  };

  return (
    <button
      type="button"
      data-theme-toggle
      aria-label={`Theme: ${LABELS[theme]}. Switch to ${LABELS[next]} theme`}
      title={`Theme: ${LABELS[theme]} — switch to ${LABELS[next]}`}
      onClick={toggle}
      className="theme-toggle mono-meta flex h-11 items-center gap-2 border-2 border-ink bg-card px-3 text-ink transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0_var(--red)]"
    >
      <Icon size={17} aria-hidden />
      <span aria-hidden>{LABELS[theme]}</span>
    </button>
  );
}
