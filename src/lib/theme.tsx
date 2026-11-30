import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "chaves.theme";
const SYSTEM_QUERY = "(prefers-color-scheme: dark)";

function readPreference(): ThemePreference {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark" || saved === "system") return saved;
  } catch {
    // localStorage blocked: fall back to the computer theme
  }
  return "system";
}

function readSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined" || !window.matchMedia) return "light";
  return window.matchMedia(SYSTEM_QUERY).matches ? "dark" : "light";
}

/**
 * The native title bar belongs to the window, not to the page, so CSS alone
 * cannot repaint it. In the Tauri shell we also tell the window which theme to
 * use; in the browser preview the call does not exist and is skipped.
 */
async function syncWindowTheme(theme: ResolvedTheme | null) {
  if (typeof window === "undefined" || !("__TAURI_INTERNALS__" in window)) return;
  try {
    const { getCurrentWindow } = await import("@tauri-apps/api/window");
    await getCurrentWindow().setTheme(theme);
  } catch {
    // The title bar keeps the system theme; the page still switches.
  }
}

interface ThemeValue {
  preference: ThemePreference;
  resolved: ResolvedTheme;
  setPreference: (preference: ThemePreference) => void;
  toggleDark: () => void;
  followSystem: boolean;
  setFollowSystem: (follow: boolean) => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>(readPreference);
  const [system, setSystem] = useState<ResolvedTheme>(readSystemTheme);

  const resolved: ResolvedTheme = preference === "system" ? system : preference;

  // Track the computer theme even while the user chose an explicit one, so
  // turning "follow the computer" back on has the right answer immediately.
  useEffect(() => {
    if (!window.matchMedia) return;
    const query = window.matchMedia(SYSTEM_QUERY);
    const update = (event: MediaQueryListEvent) => setSystem(event.matches ? "dark" : "light");
    setSystem(query.matches ? "dark" : "light");
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", resolved === "dark");
    root.style.colorScheme = resolved;
    root.dataset.theme = resolved;
    void syncWindowTheme(preference === "system" ? null : resolved);
  }, [resolved, preference]);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still holds for this session.
    }
  }, []);

  const value = useMemo<ThemeValue>(() => {
    const followSystem = preference === "system";
    return {
      preference,
      resolved,
      setPreference,
      // Flipping the switch is an explicit choice: it leaves system mode.
      toggleDark: () => setPreference(resolved === "dark" ? "light" : "dark"),
      followSystem,
      setFollowSystem: (follow: boolean) =>
        setPreference(follow ? "system" : resolved),
    };
  }, [preference, resolved, setPreference]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
}
