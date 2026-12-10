import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { PALETTE_IDS, PAGE_BG, type PaletteName } from "@/lib/palettes";
import { useTheme } from "@/hooks/useTheme";

const STORAGE_KEY = "portfolio-v3-palette";

interface PaletteContextValue {
  palette: PaletteName;
  setPalette: (p: PaletteName) => void;
  cyclePalette: () => void;
}

const PaletteContext = createContext<PaletteContextValue | null>(null);

function isPalette(value: string | null): value is PaletteName {
  return value !== null && (PALETTE_IDS as string[]).includes(value);
}

/**
 * Omarchy-style palette switching: sets data-palette on <html>; every
 * surface/accent follows via CSS variables (see index.css). Pressing "T"
 * cycles palettes (ignored while typing in form fields).
 * Must be nested inside ThemeProvider (owns the page background colour).
 */
export function PaletteProvider({ children }: { children: ReactNode }) {
  const { theme } = useTheme();
  const [palette, setPalette] = useState<PaletteName>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isPalette(saved)) return saved;
    } catch {
      // storage blocked — fall through to the pre-paint attribute / default
    }
    const attr = document.documentElement.dataset.palette;
    return isPalette(attr ?? null) ? (attr as PaletteName) : "cyan";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.palette = palette;
    root.style.backgroundColor = PAGE_BG[palette][theme];
    try {
      localStorage.setItem(STORAGE_KEY, palette);
    } catch {
      // storage blocked — palette still applies for the session
    }
  }, [palette, theme]);

  const cyclePalette = useCallback(() => {
    setPalette((p) => PALETTE_IDS[(PALETTE_IDS.indexOf(p) + 1) % PALETTE_IDS.length]);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "t" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      cyclePalette();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cyclePalette]);

  return (
    <PaletteContext.Provider value={{ palette, setPalette, cyclePalette }}>
      {children}
    </PaletteContext.Provider>
  );
}

export function usePalette() {
  const ctx = useContext(PaletteContext);
  if (!ctx) throw new Error("usePalette must be used within PaletteProvider");
  return ctx;
}
