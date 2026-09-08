/**
 * Text — every string on screen goes through this. Picks a Dynamic Type text
 * style, a semantic color role, and (optionally) the emphasized weight.
 *
 * `<Text variant="largeTitle">Today</Text>`
 * `<Text variant="body" color="secondaryLabel">12 unread</Text>`
 * `<Text variant="headline" emphasized>Storage</Text>`
 *
 * Never pass a raw fontSize — that breaks Dynamic Type and the hierarchy.
 */

import React from 'react';
import { Text as RNText, type TextProps as RNTextProps, StyleSheet } from 'react-native';
import { useTheme } from './ThemeProvider';
import type { TextStyleName } from '../tokens';

type ColorRole = 'label' | 'secondaryLabel' | 'tertiaryLabel' | 'quaternaryLabel' | 'tint';

export interface TextProps extends RNTextProps {
  variant?: TextStyleName;
  color?: ColorRole;
  emphasized?: boolean;
  /** Monospaced digits — for anything that updates in place (timers, counters). */
  monospacedDigit?: boolean;
  align?: 'auto' | 'left' | 'center' | 'right';
}

export function Text({
  variant = 'body',
  color = 'label',
  emphasized = false,
  monospacedDigit = false,
  align,
  style,
  ...rest
}: TextProps) {
  const t = useTheme();
  const spec = t.text[variant];

  return (
    <RNText
      {...rest}
      // wrap by default — the typography skill: prefer wrapping to truncating
      style={[
        {
          color: color === 'tint' ? t.color.tint : t.color[color],
          fontFamily: t.font.text,
          fontSize: spec.fontSize,
          lineHeight: spec.lineHeight,
          fontWeight: emphasized ? spec.emphasizedWeight : spec.fontWeight,
          letterSpacing: spec.letterSpacing,
          textAlign: align,
          fontVariant: monospacedDigit ? ['tabular-nums'] : undefined,
        },
        style,
      ]}
    />
  );
}

/** Small uppercase label used for grouped-list section headers (an iOS convention). */
export function SectionLabel({ style, ...rest }: RNTextProps) {
  const t = useTheme();
  return (
    <RNText
      {...rest}
      style={[
        styles.sectionLabel,
        {
          color: t.color.secondaryLabel,
          fontFamily: t.font.text,
          fontSize: t.text.footnote.fontSize,
          lineHeight: t.text.footnote.lineHeight,
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontWeight: '400',
  },
});
