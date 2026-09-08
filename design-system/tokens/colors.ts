/**
 * Semantic + system color tokens — Apple's iOS/iPadOS palette, light and dark.
 *
 * Values are Apple's published UIKit dynamic colors (Human Interface Guidelines →
 * Color). Use the SEMANTIC names in UI code (`label`, `separator`, `fill.primary`),
 * not raw hexes — that is what gives you correct dark mode, contrast, and the
 * "materials sit on the navigation layer" rules for free.
 *
 * Pair with: claude-code-apple-skills-main/skills/design/liquid-glass  (material rules)
 */

export type ColorScheme = 'light' | 'dark';

/** The 12 tinted system colors. Tint only PRIMARY actions with these. */
const systemPalette = {
  light: {
    red: '#FF3B30',
    orange: '#FF9500',
    yellow: '#FFCC00',
    green: '#34C759',
    mint: '#00C7BE',
    teal: '#30B0C7',
    cyan: '#32ADE6',
    blue: '#007AFF',
    indigo: '#5856D6',
    purple: '#AF52DE',
    pink: '#FF2D55',
    brown: '#A2845E',
    gray: '#8E8E93',
    gray2: '#AEAEB2',
    gray3: '#C7C7CC',
    gray4: '#D1D1D6',
    gray5: '#E5E5EA',
    gray6: '#F2F2F7',
  },
  dark: {
    red: '#FF453A',
    orange: '#FF9F0A',
    yellow: '#FFD60A',
    green: '#30D158',
    mint: '#63E6E2',
    teal: '#40C8E0',
    cyan: '#64D2FF',
    blue: '#0A84FF',
    indigo: '#5E5CE6',
    purple: '#BF5AF2',
    pink: '#FF375F',
    brown: '#AC8E68',
    gray: '#8E8E93',
    gray2: '#636366',
    gray3: '#48484A',
    gray4: '#3A3A3C',
    gray5: '#2C2C2E',
    gray6: '#1C1C1E',
  },
} as const;

const light = {
  // Content
  label: '#000000',
  secondaryLabel: 'rgba(60,60,67,0.60)',
  tertiaryLabel: 'rgba(60,60,67,0.30)',
  quaternaryLabel: 'rgba(60,60,67,0.18)',
  placeholderText: 'rgba(60,60,67,0.30)',

  // Backgrounds — plain screens
  background: '#FFFFFF',
  secondaryBackground: '#F2F2F7',
  tertiaryBackground: '#FFFFFF',

  // Backgrounds — grouped screens (Settings-style lists)
  groupedBackground: '#F2F2F7',
  secondaryGroupedBackground: '#FFFFFF',
  tertiaryGroupedBackground: '#F2F2F7',

  // Fills — behind small UI elements (segmented controls, chips, sliders)
  fill: {
    primary: 'rgba(120,120,128,0.20)',
    secondary: 'rgba(120,120,128,0.16)',
    tertiary: 'rgba(118,118,128,0.12)',
    quaternary: 'rgba(116,116,128,0.08)',
  },

  // Lines
  separator: 'rgba(60,60,67,0.29)', // allows some blending
  opaqueSeparator: '#C6C6C8',

  tint: systemPalette.light.blue, // default app accent — override per brand
  system: systemPalette.light,
} as const;

const dark: typeof light = {
  label: '#FFFFFF',
  secondaryLabel: 'rgba(235,235,245,0.60)',
  tertiaryLabel: 'rgba(235,235,245,0.30)',
  quaternaryLabel: 'rgba(235,235,245,0.16)',
  placeholderText: 'rgba(235,235,245,0.30)',

  background: '#000000',
  secondaryBackground: '#1C1C1E',
  tertiaryBackground: '#2C2C2E',

  groupedBackground: '#000000',
  secondaryGroupedBackground: '#1C1C1E',
  tertiaryGroupedBackground: '#2C2C2E',

  fill: {
    primary: 'rgba(120,120,128,0.36)',
    secondary: 'rgba(120,120,128,0.32)',
    tertiary: 'rgba(118,118,128,0.24)',
    quaternary: 'rgba(118,118,128,0.18)',
  },

  separator: 'rgba(84,84,88,0.60)',
  opaqueSeparator: '#38383A',

  tint: systemPalette.dark.blue,
  system: systemPalette.dark,
};

export const colors = { light, dark } as const;
export type Colors = typeof light;

/** Resolve the palette for a scheme. Feed this into the ThemeProvider. */
export const paletteFor = (scheme: ColorScheme): Colors =>
  scheme === 'dark' ? dark : light;
