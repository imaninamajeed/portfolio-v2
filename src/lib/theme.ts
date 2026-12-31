import { prefersReducedMotion } from "./dom";

/** What is on screen. */
export type Theme = "dark" | "light";
/** What the visitor chose. "system" follows the OS setting. */
export type ThemePreference = Theme | "system";

export const THEME_KEY = "theme";

/** Matches `--bg` in each theme; keeps the mobile browser chrome in step with the page. */
export const THEME_COLOR: Record<Theme, string> = { dark: "#06070A", light: "#F3F4EF" };

const LIGHT_QUERY = "(prefers-color-scheme: light)";

/**
 * Runs inline in <head> before first paint, so the page never flashes the wrong theme.
 * `data-theme` holds the theme on screen, `data-theme-preference` the choice behind it.
 * The system setting is the default when nothing is saved; without JS the page is dark.
 */
export const THEME_INIT_SCRIPT = `(function(){var p="system",d=document.documentElement;try{var s=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(s==="light"||s==="dark")p=s}catch(e){}d.dataset.themePreference=p;d.dataset.theme=p==="system"?(matchMedia(${JSON.stringify(LIGHT_QUERY)}).matches?"light":"dark"):p})()`;

const parsePreference = (value: string | null | undefined): ThemePreference =>
  value === "light" || value === "dark" ? value : "system";

export const readTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export const readPreference = (): ThemePreference => parsePreference(document.documentElement.dataset.themePreference);

export function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-theme-preference"],
  });
  return () => observer.disconnect();
}

function applyPreference(preference: ThemePreference) {
  const system: Theme = window.matchMedia(LIGHT_QUERY).matches ? "light" : "dark";
  const theme = preference === "system" ? system : preference;
  document.documentElement.dataset.themePreference = preference;
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
}

/** Applies and saves a choice, crossfading the page where supported instead of snapping colours. */
export function setPreference(preference: ThemePreference) {
  try {
    localStorage.setItem(THEME_KEY, preference);
  } catch {
    // Storage can be blocked (private mode); the theme still applies for this visit.
  }
  if (document.startViewTransition && !prefersReducedMotion()) {
    document.startViewTransition(() => applyPreference(preference));
  } else {
    applyPreference(preference);
  }
}

/** Flips to the opposite of what is on screen, as an explicit light or dark choice. */
export const toggleTheme = () => setPreference(readTheme() === "light" ? "dark" : "light");

/** Re-applies the saved choice. Dev Strict Mode can clear <html> attributes. */
export function restoreTheme() {
  try {
    applyPreference(parsePreference(localStorage.getItem(THEME_KEY)));
  } catch {
    applyPreference(readPreference());
  }
}

/** Follows OS changes while on "system", and choices made in other tabs. */
export function watchTheme() {
  const media = window.matchMedia(LIGHT_QUERY);
  const onSystemChange = () => applyPreference(readPreference());
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_KEY || e.key === null) restoreTheme();
  };
  media.addEventListener("change", onSystemChange);
  window.addEventListener("storage", onStorage);
  return () => {
    media.removeEventListener("change", onSystemChange);
    window.removeEventListener("storage", onStorage);
  };
}
