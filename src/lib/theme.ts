/**
 * Light / dark theme. The choice is kept on this device; "system" follows the phone or computer.
 * The script in app/layout.tsx applies it before the first paint so pages never flash.
 */
export type ThemeChoice = "system" | "light" | "dark";

export const THEME_KEY = "nara.theme";

/** Inlined into <head>; keep it tiny and dependency-free. */
export const THEME_SCRIPT = `(function(){try{var c=localStorage.getItem("${THEME_KEY}")||"system";var d=c==="dark"||(c==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

export function getThemeChoice(): ThemeChoice {
  const c = localStorage.getItem(THEME_KEY);
  return c === "light" || c === "dark" ? c : "system";
}

export function applyTheme(choice: ThemeChoice) {
  const dark = choice === "dark" || (choice === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  const meta = document.querySelector('meta[name="theme-color"]');
  meta?.setAttribute("content", dark ? "#0a111d" : "#ffffff");
}

export function setThemeChoice(choice: ThemeChoice) {
  if (choice === "system") localStorage.removeItem(THEME_KEY);
  else localStorage.setItem(THEME_KEY, choice);
  applyTheme(choice);
  window.dispatchEvent(new Event("nara-theme"));
}

/** Keeps "system" in step when the device switches between light and dark. */
export function watchSystemTheme(): () => void {
  const mq = matchMedia("(prefers-color-scheme: dark)");
  const on = () => getThemeChoice() === "system" && applyTheme("system");
  mq.addEventListener("change", on);
  return () => mq.removeEventListener("change", on);
}
