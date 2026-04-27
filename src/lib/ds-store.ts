import { create } from "zustand";

export type ColorTokens = {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  destructiveForeground: string;
  border: string;
  input: string;
  ring: string;
};

export type TypographyTokens = {
  fontDisplay: string;
  fontBody: string;
  fontMono: string;
  baseSize: number; // px
  scale: number; // modular scale ratio
  lineHeight: number;
  letterSpacing: number; // em
  weightBody: number;
  weightHeading: number;
};

export type SpacingTokens = {
  base: number; // px
  steps: number; // number of steps
};

export type RadiusTokens = {
  none: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  full: number;
};

export type ShadowTokens = {
  sm: string;
  md: string;
  lg: string;
  xl: string;
  glow: string;
};

export type BrandMeta = {
  name: string;
  description: string;
  prefix: string; // CSS var prefix, e.g. "ds"
};

export type DesignSystem = {
  meta: BrandMeta;
  colors: ColorTokens;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  radius: RadiusTokens;
  shadows: ShadowTokens;
};

type Store = DesignSystem & {
  setMeta: (m: Partial<BrandMeta>) => void;
  setColor: (k: keyof ColorTokens, value: string) => void;
  setTypography: (t: Partial<TypographyTokens>) => void;
  setSpacing: (s: Partial<SpacingTokens>) => void;
  setRadius: (r: Partial<RadiusTokens>) => void;
  setShadow: (k: keyof ShadowTokens, value: string) => void;
  reset: () => void;
  loadPreset: (preset: DesignSystem) => void;
};

export const DEFAULT_DS: DesignSystem = {
  meta: {
    name: "Jota Design System",
    description: "Designmare System para a marca JOTA, focada em produtos de alta qualidade e inovação.",
    prefix: "ds",
  },
  colors: {
    background: "0 0% 100%",
    foreground: "222 47% 11%",
    card: "0 0% 100%",
    cardForeground: "222 47% 11%",
    primary: "221 83% 53%",
    primaryForeground: "210 40% 98%",
    secondary: "210 40% 96%",
    secondaryForeground: "222 47% 11%",
    muted: "210 40% 96%",
    mutedForeground: "215 16% 47%",
    accent: "262 83% 58%",
    accentForeground: "210 40% 98%",
    destructive: "0 84% 60%",
    destructiveForeground: "0 0% 100%",
    border: "214 32% 91%",
    input: "214 32% 91%",
    ring: "221 83% 53%",
  },
  typography: {
    fontDisplay: "Space Grotesk",
    fontBody: "Inter",
    fontMono: "JetBrains Mono",
    baseSize: 16,
    scale: 1.25,
    lineHeight: 1.55,
    letterSpacing: -0.01,
    weightBody: 400,
    weightHeading: 700,
  },
  spacing: { base: 4, steps: 12 },
  radius: { none: 0, sm: 4, md: 8, lg: 12, xl: 20, full: 9999 },
  shadows: {
    sm: "0 1px 2px 0 hsl(0 0% 0% / 0.05)",
    md: "0 4px 6px -1px hsl(0 0% 0% / 0.10), 0 2px 4px -2px hsl(0 0% 0% / 0.05)",
    lg: "0 10px 15px -3px hsl(0 0% 0% / 0.10), 0 4px 6px -4px hsl(0 0% 0% / 0.10)",
    xl: "0 25px 50px -12px hsl(0 0% 0% / 0.25)",
    glow: "0 0 0 1px hsl(221 83% 53% / 0.2), 0 10px 30px -10px hsl(221 83% 53% / 0.5)",
  },
};

export const useDS = create<Store>((set) => ({
  ...DEFAULT_DS,
  setMeta: (m) => set((s) => ({ meta: { ...s.meta, ...m } })),
  setColor: (k, value) => set((s) => ({ colors: { ...s.colors, [k]: value } })),
  setTypography: (t) => set((s) => ({ typography: { ...s.typography, ...t } })),
  setSpacing: (sp) => set((s) => ({ spacing: { ...s.spacing, ...sp } })),
  setRadius: (r) => set((s) => ({ radius: { ...s.radius, ...r } })),
  setShadow: (k, value) => set((s) => ({ shadows: { ...s.shadows, [k]: value } })),
  reset: () => set(() => ({ ...DEFAULT_DS })),
  loadPreset: (preset) => set(() => ({ ...preset })),
}));
