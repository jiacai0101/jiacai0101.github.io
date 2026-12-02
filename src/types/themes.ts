export interface ThemeColors {
    background: string;
    foreground: string;
    primary: string;
    accent: string;
    muted: string;
    border: string;
    surface: string;
}

export interface Theme extends ThemeColors {
    isDark: boolean;
}

export type ThemeName = string;