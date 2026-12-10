export type PaletteName = "cyan" | "teal" | "mono" | "coral" | "tokyo" | "catppuccin" | "nord" | "rosepine";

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
  { id: "tokyo", label: "Tokyo Night", swatches: ["#1a1b26", "#7aa2f7", "#a9b1d6"] },
  { id: "catppuccin", label: "Catppuccin", swatches: ["#1e1e2e", "#cba6f7", "#cdd6f4"] },
  { id: "nord", label: "Nord", swatches: ["#2e3440", "#88c0d0", "#eceff4"] },
  { id: "rosepine", label: "Rosé Pine", swatches: ["#232136", "#ea9a97", "#e0def4"] },
];

export const PALETTE_IDS: PaletteName[] = PALETTES.map((p) => p.id);

/** Pre-paint/page background per palette per mode (kept in sync with index.css vars). */
export const PAGE_BG: Record<PaletteName, { dark: string; light: string }> = {
  cyan: { dark: "#05070b", light: "#f1f5f9" },
  teal: { dark: "#060a09", light: "#f2f7f5" },
  mono: { dark: "#09090b", light: "#f4f4f5" },
  coral: { dark: "#070812", light: "#f4f6fb" },
  tokyo: { dark: "#1a1b26", light: "#e6e7ed" },
  catppuccin: { dark: "#1e1e2e", light: "#eff1f5" },
  nord: { dark: "#2e3440", light: "#eceff4" },
  rosepine: { dark: "#232136", light: "#faf4ed" },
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
  tokyo: {
    dark: ["#ffffff", "#a9b1d6", "#7aa2f7", "#7dcfff"],
    light: ["#2959aa", "#22468a", "#0f4b6e", "#2e5aa8"],
  },
  catppuccin: {
    dark: ["#ffffff", "#cba6f7", "#89b4fa", "#f5c2e7"],
    light: ["#8839ef", "#1e66f5", "#8839ef", "#179299"],
  },
  nord: {
    dark: ["#ffffff", "#88c0d0", "#8fbcbb", "#a3be8c"],
    light: ["#5e81ac", "#81a1c1", "#8fbcbb", "#4c566a"],
  },
  rosepine: {
    dark: ["#ffffff", "#ea9a97", "#c4a7e7", "#9ccfd8"],
    light: ["#d7827e", "#907aa9", "#286983", "#56949f"],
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
  tokyo: {
    dark: { base: [0.1, 0.11, 0.2], marker: [0.48, 0.64, 0.97], glow: [0.4, 0.55, 0.9], arc: [0.5, 0.65, 0.97] },
    light: { base: [0.85, 0.87, 0.92], marker: [0.16, 0.35, 0.67], glow: [0.6, 0.75, 1], arc: [0.2, 0.4, 0.75] },
  },
  catppuccin: {
    dark: { base: [0.12, 0.12, 0.22], marker: [0.8, 0.65, 0.97], glow: [0.7, 0.55, 0.95], arc: [0.8, 0.65, 0.97] },
    light: { base: [0.9, 0.91, 0.96], marker: [0.53, 0.22, 0.94], glow: [0.8, 0.6, 0.98], arc: [0.53, 0.22, 0.94] },
  },
  nord: {
    dark: { base: [0.18, 0.2, 0.25], marker: [0.53, 0.75, 0.82], glow: [0.5, 0.78, 0.85], arc: [0.55, 0.8, 0.88] },
    light: { base: [0.92, 0.94, 0.96], marker: [0.37, 0.51, 0.67], glow: [0.65, 0.8, 0.9], arc: [0.4, 0.55, 0.72] },
  },
  rosepine: {
    dark: { base: [0.14, 0.13, 0.22], marker: [0.92, 0.6, 0.59], glow: [0.9, 0.55, 0.55], arc: [0.92, 0.6, 0.59] },
    light: { base: [0.98, 0.96, 0.93], marker: [0.85, 0.51, 0.49], glow: [0.95, 0.75, 0.7], arc: [0.85, 0.51, 0.49] },
  },
};
