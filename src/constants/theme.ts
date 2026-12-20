/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#000000",
    background: "#ffffff",
    backgroundElement: "#F0F0F3",
    backgroundSelected: "#E0E1E6",
    textSecondary: "#60646C",
  },
  dark: {
    text: "#F4F7FC",
    background: "#222A39",
    backgroundElement: "#2C3547",
    backgroundSelected: "#1B2230",
    textSecondary: "#AAB6C8",
  },
} as const;

export const Palette = {
  background: "#222A39",
  surface: "#1B2230",
  card: "#2C3547",
  elevated: "#364155",
  accent: "#20C4ED",
  blue: "#4054F4",
  accentEnd: "#4054F4",
  success: "#22C55E",
  warning: "#F59E0B",
  text: "#F4F7FC",
  muted: "#AAB6C8",
  subtle: "#7C8AA1",
  border: "#3A4659",
  greenWash: "#1D3A34",
  purpleWash: "#203A55",
  blueWash: "#203B55",
  orangeWash: "#3A3329",
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
