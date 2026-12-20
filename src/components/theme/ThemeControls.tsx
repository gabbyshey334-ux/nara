"use client";

import { useEffect, useState } from "react";
import { getThemeChoice, setThemeChoice, watchSystemTheme, type ThemeChoice } from "@/lib/theme";

function useThemeChoice() {
  const [choice, setChoice] = useState<ThemeChoice | null>(null);
  useEffect(() => {
    const sync = () => setChoice(getThemeChoice());
    sync();
    window.addEventListener("nara-theme", sync);
    const unwatch = watchSystemTheme();
    return () => {
      window.removeEventListener("nara-theme", sync);
      unwatch();
    };
  }, []);
  return choice;
}

const Sun = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
  </svg>
);
const Moon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
  </svg>
);
const Screen = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8 20h8M12 16v4" />
  </svg>
);

/** Small icon button for headers: switches between light and dark. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  useThemeChoice(); // re-render when the theme changes elsewhere
  return (
    <button
      type="button"
      onClick={() => setThemeChoice(document.documentElement.classList.contains("dark") ? "light" : "dark")}
      className={`grid size-10 place-items-center rounded-xl text-body transition-colors hover:bg-surface-2 hover:text-navy ${className}`}
    >
      <span className="dark:hidden" aria-hidden="true">
        <Moon />
      </span>
      <span className="hidden dark:inline" aria-hidden="true">
        <Sun />
      </span>
      <span className="sr-only">Switch between light and dark theme</span>
    </button>
  );
}

const OPTIONS: { value: ThemeChoice; label: string; icon: () => React.ReactElement }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "Same as device", icon: Screen },
];

/** Settings card: Light, Dark or follow the device. */
export function AppearanceSettings() {
  const choice = useThemeChoice();
  return (
    <section aria-labelledby="appearance-title" className="rounded-2xl bg-card p-6 ring-1 ring-line">
      <h2 id="appearance-title" className="text-[18px] font-bold text-navy">Appearance</h2>
      <p className="mt-1 text-[14px] text-body">Choose how Nara looks on this device.</p>
      <div role="radiogroup" aria-labelledby="appearance-title" className="mt-4 grid gap-2 sm:grid-cols-3">
        {OPTIONS.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={choice === value}
            onClick={() => setThemeChoice(value)}
            className={`flex h-12 items-center justify-center gap-2 rounded-xl text-[14px] font-medium transition-colors ${choice === value ? "bg-primary-500 text-white" : "bg-surface text-navy ring-1 ring-line hover:ring-primary-200"}`}
          >
            <Icon />
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
