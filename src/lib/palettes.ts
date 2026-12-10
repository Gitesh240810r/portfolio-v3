export type PaletteName = "cyan" | "teal" | "mono" | "coral";

export interface PaletteMeta {
  id: PaletteName;
  label: string;
  /** Three swatch dots shown in the switcher menu: [page, accent, foreground]. */
  swatches: [string, string, string];
}

export const PALETTES: PaletteMeta[] = [
  { id: "cyan", label: "Cyan", swatches: ["#05070b", "#22d3ee", "#e2e8f0"] },
  { id: "teal", label: "Teal", swatches: ["#060a09", "#2dd4bf", "#e6f2ee"] },
  { id: "mono", label: "Mono", swatches: ["#09090b", "#fafafa", "#a1a1aa"] },
  { id: "coral", label: "Coral", swatches: ["#070812", "#fb923c", "#eef0fa"] },
];

export const PALETTE_IDS: PaletteName[] = PALETTES.map((p) => p.id);

/** Pre-paint/page background per palette per mode (kept in sync with index.css vars). */
export const PAGE_BG: Record<PaletteName, { dark: string; light: string }> = {
  cyan: { dark: "#05070b", light: "#f1f5f9" },
  teal: { dark: "#060a09", light: "#f2f7f5" },
  mono: { dark: "#09090b", light: "#f4f4f5" },
  coral: { dark: "#070812", light: "#f4f6fb" },
};

/** Warp streak tints per palette. */
export const WARP_PALETTES: Record<PaletteName, { dark: string[]; light: string[] }> = {
  cyan: {
    dark: ["#ffffff", "#bae6fd", "#7dd3fc", "#e0f2fe"],
    light: ["#0369a1", "#0284c7", "#0891b2", "#075985"],
  },
  teal: {
    dark: ["#ffffff", "#99f6e4", "#2dd4bf", "#ccfbf1"],
    light: ["#134e4a", "#115e59", "#0f766e", "#14b8a6"],
  },
  mono: {
    dark: ["#ffffff", "#e4e4e7", "#a1a1aa", "#fafafa"],
    light: ["#27272a", "#3f3f46", "#52525b", "#18181b"],
  },
  coral: {
    dark: ["#ffffff", "#ffedd5", "#fdba74", "#fb923c"],
    light: ["#9a3412", "#c2410c", "#ea580c", "#7c2d12"],
  },
};

type Rgb = [number, number, number];

export interface GlobeColors {
  base: Rgb;
  marker: Rgb;
  glow: Rgb;
  arc: Rgb;
}

/** Cobe globe colours per palette per mode. */
export const GLOBE_COLORS: Record<PaletteName, { dark: GlobeColors; light: GlobeColors }> = {
  cyan: {
    dark: { base: [0.1, 0.28, 0.42], marker: [0.25, 0.85, 0.95], glow: [0.15, 0.5, 0.75], arc: [0.35, 0.8, 0.95] },
    light: { base: [0.7, 0.84, 0.94], marker: [0.03, 0.55, 0.7], glow: [0.55, 0.8, 0.95], arc: [0.05, 0.6, 0.78] },
  },
  teal: {
    dark: { base: [0.04, 0.12, 0.1], marker: [0.3, 0.95, 0.8], glow: [0.15, 0.8, 0.65], arc: [0.35, 0.9, 0.75] },
    light: { base: [0.85, 0.95, 0.92], marker: [0.05, 0.6, 0.5], glow: [0.6, 0.9, 0.8], arc: [0.1, 0.65, 0.55] },
  },
  mono: {
    dark: { base: [0.08, 0.08, 0.09], marker: [0.95, 0.95, 0.96], glow: [0.7, 0.7, 0.72], arc: [0.85, 0.85, 0.87] },
    light: { base: [0.9, 0.9, 0.91], marker: [0.1, 0.1, 0.11], glow: [0.75, 0.75, 0.77], arc: [0.25, 0.25, 0.27] },
  },
  coral: {
    dark: { base: [0.05, 0.07, 0.18], marker: [0.98, 0.72, 0.45], glow: [0.95, 0.55, 0.3], arc: [0.99, 0.68, 0.42] },
    light: { base: [0.88, 0.91, 0.99], marker: [0.85, 0.38, 0.08], glow: [0.98, 0.8, 0.6], arc: [0.9, 0.45, 0.15] },
  },
};
