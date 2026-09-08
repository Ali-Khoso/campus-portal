/**
 * Type scale — Apple's Dynamic Type text styles at the default (Large) content size.
 *
 * Rule 1 from the typography skill: build hierarchy from 2–3 text styles + an
 * emphasized (bold-trait) variant BEFORE reaching for new fonts or hardcoded sizes.
 * Each style is a size + weight + line-height + tracking combo; on Apple platforms
 * the system font also applies its own optical sizing between 17 and 28pt.
 *
 * `letterSpacing` here approximates SF's built-in tracking so the web / Android
 * builds match iOS closely. On iOS with the system font it layers on top of the
 * system's own tracking — keep these small.
 *
 * Pair with: claude-code-apple-skills-main/skills/design/typography
 */

import { Platform } from 'react-native';

/**
 * Use the platform system font. On Apple platforms this resolves to San Francisco
 * (SF Pro Text / Display with optical sizing); elsewhere to the platform UI font.
 * A brand font goes here instead — but then you own Dynamic Type scaling (see skill).
 */
export const fontFamily = {
  text: Platform.select({
    ios: 'System',
    android: 'sans-serif',
    default: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  }),
  rounded: Platform.select({
    ios: 'System', // apply `fontDesign: 'rounded'` / SF Pro Rounded at call site on iOS 16.4+
    android: 'sans-serif-medium',
    default: 'ui-rounded, "SF Pro Rounded", system-ui, sans-serif',
  }),
  mono: Platform.select({
    ios: 'Menlo',
    android: 'monospace',
    default: 'ui-monospace, "SF Mono", "Cascadia Code", Menlo, monospace',
  }),
} as const;

export type TextStyleName =
  | 'largeTitle'
  | 'title1'
  | 'title2'
  | 'title3'
  | 'headline'
  | 'body'
  | 'callout'
  | 'subheadline'
  | 'footnote'
  | 'caption1'
  | 'caption2';

export interface TextStyleSpec {
  fontSize: number;
  lineHeight: number;
  fontWeight: '400' | '600' | '700';
  letterSpacing: number;
  /** weight used when the emphasized (bold-trait) variant is requested */
  emphasizedWeight: '600' | '700';
}

export const textStyles: Record<TextStyleName, TextStyleSpec> = {
  largeTitle:  { fontSize: 34, lineHeight: 41, fontWeight: '400', letterSpacing: 0.37,  emphasizedWeight: '700' },
  title1:      { fontSize: 28, lineHeight: 34, fontWeight: '400', letterSpacing: 0.36,  emphasizedWeight: '700' },
  title2:      { fontSize: 22, lineHeight: 28, fontWeight: '400', letterSpacing: 0.35,  emphasizedWeight: '700' },
  title3:      { fontSize: 20, lineHeight: 25, fontWeight: '400', letterSpacing: 0.38,  emphasizedWeight: '600' },
  headline:    { fontSize: 17, lineHeight: 22, fontWeight: '600', letterSpacing: -0.43, emphasizedWeight: '700' },
  body:        { fontSize: 17, lineHeight: 22, fontWeight: '400', letterSpacing: -0.43, emphasizedWeight: '600' },
  callout:     { fontSize: 16, lineHeight: 21, fontWeight: '400', letterSpacing: -0.31, emphasizedWeight: '600' },
  subheadline: { fontSize: 15, lineHeight: 20, fontWeight: '400', letterSpacing: -0.23, emphasizedWeight: '600' },
  footnote:    { fontSize: 13, lineHeight: 18, fontWeight: '400', letterSpacing: -0.08, emphasizedWeight: '600' },
  caption1:    { fontSize: 12, lineHeight: 16, fontWeight: '400', letterSpacing: 0,     emphasizedWeight: '600' },
  caption2:    { fontSize: 11, lineHeight: 13, fontWeight: '400', letterSpacing: 0.06,  emphasizedWeight: '600' },
};

/** Multiply every fontSize/lineHeight by this to approximate a Dynamic Type step. */
export const dynamicTypeScale = {
  xSmall: 0.882,
  small: 0.941,
  medium: 1.0,
  large: 1.0, // default
  xLarge: 1.118,
  xxLarge: 1.235,
  xxxLarge: 1.353,
  // Accessibility sizes — layouts must switch to vertical stacks here.
  ax1: 1.6,
  ax2: 1.9,
  ax3: 2.35,
  ax4: 2.75,
  ax5: 3.1,
} as const;
