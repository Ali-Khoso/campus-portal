/**
 * Card — a raised content container. Content layer: opaque surface + soft shadow,
 * NOT glass. Use for dashboard tiles, summary panels, media cells.
 *
 *   <Card><Text variant="title3" emphasized>Today</Text>…</Card>
 *   <Card onPress={open} padded={false}><Image …/></Card>
 */

import React from 'react';
import { View, Pressable, Platform, StyleSheet, type ViewProps } from 'react-native';
import { useTheme } from './ThemeProvider';

export interface CardProps extends ViewProps {
  onPress?: () => void;
  padded?: boolean;
  /** 'elevated' (shadow) | 'grouped' (flat, on groupedBackground) */
  appearance?: 'elevated' | 'grouped';
}

export function Card({ onPress, padded = true, appearance = 'elevated', style, children, ...rest }: CardProps) {
  const t = useTheme();

  const surface = {
    backgroundColor:
      appearance === 'elevated' ? t.color.secondaryGroupedBackground : t.color.secondaryBackground,
    borderRadius: t.radius.card,
    padding: padded ? t.spacing.lg : 0,
    ...(appearance === 'elevated'
      ? Platform.select({
          web: { boxShadow: t.scheme === 'dark' ? '0 1px 3px rgba(0,0,0,0.5)' : '0 1px 3px rgba(0,0,0,0.12), 0 8px 24px rgba(0,0,0,0.06)' },
          default: {
            shadowColor: '#000',
            shadowOpacity: t.scheme === 'dark' ? 0.5 : 0.12,
            shadowRadius: 12,
            shadowOffset: { width: 0, height: 4 },
            elevation: 3,
          },
        })
      : { borderWidth: t.hairline, borderColor: t.color.separator }),
  } as const;

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={({ pressed }) => [surface, { opacity: pressed ? 0.92 : 1 }, style as any]}
        {...rest}
      >
        {children}
      </Pressable>
    );
  }
  return (
    <View style={[surface, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({});
