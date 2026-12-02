import type { Theme, ThemeColors, ThemeName } from "../types/themes";

export { type Theme, type ThemeName, type ThemeColors };

export const THEMES: Record<string, Theme> = {
    light_default: {
        background: "oklch(0.99 0 0)",
        foreground: "oklch(0.15 0 0)",
        primary: "oklch(0.22 0 0)",
        accent: "oklch(0.91 0 0)",
        muted: "oklch(0.36 0 0)",
        border: "oklch(0.82 0 0)",
        surface: "oklch(0.95 0 0)",
        isDark: false,
    },
    dark_default: {
        background: "oklch(0.215 0 0)",
        foreground: "oklch(0.97 0 0)",
        primary: "oklch(0.94 0 0)",
        accent: "oklch(0.36 0 0)",
        muted: "oklch(0.82 0 0)",
        border: "oklch(1 0 0 / 18%)",
        surface: "oklch(0.315 0 0)",
        isDark: true,
    },
    light_notepad: {
        isDark: false,
        background: "oklch(0.99 0 0)",
        surface: "oklch(0.95 0 0)",
        foreground: "oklch(0.15 0 0)",
        primary: "oklch(0.22 0 0)",
        muted: "oklch(0.36 0 0)",
        border: "oklch(0.82 0 0)",
        accent: "oklch(0.91 0 0)",
    },
    dark_notepad: {
        isDark: true,
        background: "oklch(0.215 0 0)",
        surface: "oklch(0.315 0 0)",
        foreground: "oklch(0.97 0 0)",
        primary: "oklch(0.94 0 0)",
        muted: "oklch(0.82 0 0)",
        border: "oklch(1 0 0 / 18%)",
        accent: "oklch(0.36 0 0)",
    },
};
