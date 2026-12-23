import { BgThemeId } from "@/types";

export interface BgThemePreset {
  id: BgThemeId;
  label: string;
  viLabel: string;
  swatchHex: string;
  accentHex: string;
}

export const BG_THEME_PRESETS: BgThemePreset[] = [
  {
    id: "default",
    label: "Default",
    viLabel: "Mặc định",
    swatchHex: "#FAF9F6",
    accentHex: "#4F8662",
  },
  {
    id: "blue",
    label: "Blue",
    viLabel: "Xanh dương",
    swatchHex: "#93C5FD",
    accentHex: "#2563EB",
  },
  {
    id: "purple",
    label: "Purple",
    viLabel: "Tím",
    swatchHex: "#C4B5FD",
    accentHex: "#7C3AED",
  },
  {
    id: "yellow",
    label: "Yellow",
    viLabel: "Vàng",
    swatchHex: "#FDE047",
    accentHex: "#D97706",
  },
  {
    id: "red",
    label: "Red",
    viLabel: "Đỏ",
    swatchHex: "#FCA5A5",
    accentHex: "#DC2626",
  },
  {
    id: "pink",
    label: "Pink",
    viLabel: "Hồng",
    swatchHex: "#F9A8D4",
    accentHex: "#DB2777",
  },
];

export const BG_THEME_STORAGE_KEY = "mindful_bg_theme_v1";

const VALID_THEMES = new Set<BgThemeId>([
  "default",
  "blue",
  "purple",
  "yellow",
  "red",
  "pink",
]);

export function loadBgTheme(): BgThemeId {
  if (typeof window === "undefined") return "default";
  try {
    const raw = window.localStorage.getItem(BG_THEME_STORAGE_KEY) as BgThemeId | null;
    if (raw && VALID_THEMES.has(raw)) {
      return raw;
    }
    return "default";
  } catch {
    return "default";
  }
}

export function saveBgTheme(theme: BgThemeId): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(BG_THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage quota errors
  }
}

export function applyBgThemeToDom(theme: BgThemeId): void {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-bg-theme", theme);
}
