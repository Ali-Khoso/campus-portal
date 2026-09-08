/**
 * Design tokens — Apple's iOS design language, translated for React Native +
 * React Native for Web (so the same values render on iOS, Android, the browser,
 * and inside Tauri on the desktop).
 *
 * Distilled from claude-code-apple-skills-main/skills/design/:
 *   colors.ts     ← Human Interface Guidelines → Color
 *   typography.ts ← design/typography  (Dynamic Type text styles, SF family)
 *   layout.ts     ← 4pt grid, continuous-corner radii, 44pt hit targets
 *   materials.ts  ← design/liquid-glass  (navigation-layer glass, Regular vs Clear)
 *   motion.ts     ← design/animation-patterns  (Gen-3 springs, ≤0.5s, reduce-motion)
 */

export * from './colors';
export * from './typography';
export * from './layout';
export * from './materials';
export * from './motion';

import { paletteFor, type ColorScheme } from './colors';
import { textStyles, fontFamily } from './typography';
import { spacing, radius, concentric, hitTarget, hairline } from './layout';
import { materialFor } from './materials';
import { springs, curves, pressScale } from './motion';

/** Everything resolved for one color scheme — what the ThemeProvider hands to `useTheme()`. */
export const themeFor = (scheme: ColorScheme) => ({
  scheme,
  color: paletteFor(scheme),
  text: textStyles,
  font: fontFamily,
  spacing,
  radius,
  concentric,
  hitTarget,
  hairline,
  material: (name?: Parameters<typeof materialFor>[1]) => materialFor(scheme, name),
  spring: springs,
  curve: curves,
  pressScale,
});

export type Theme = ReturnType<typeof themeFor>;
