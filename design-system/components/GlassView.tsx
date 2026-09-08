/**
 * GlassView — Liquid Glass surface for the NAVIGATION layer only (bars, toolbars,
 * floating action clusters, the tab bar). Do not wrap list rows or cards in it,
 * and never nest a GlassView inside another (no glass on glass).
 *
 * Native  → expo-blur BlurView + a thin tint overlay.
 * Web/Tauri → CSS backdrop-filter (from materials.web). Falls back to an opaque
 *             tint where backdrop-filter is unsupported.
 *
 *   <GlassView variant="regular" style={styles.tabBar}>…</GlassView>
 */

import React from 'react';
import { View, Platform, StyleSheet, type ViewProps } from 'react-native';
import { useTheme } from './ThemeProvider';

// Native only. On web this import is tree-shaken by the .web resolver / Platform guard.
let BlurView: React.ComponentType<any> | null = null;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  BlurView = require('expo-blur').BlurView;
} catch {
  BlurView = null;
}

type Variant = 'regular' | 'thin' | 'ultraThin' | 'clear' | 'chrome';

export interface GlassViewProps extends ViewProps {
  variant?: Variant;
  /** Rounded corners. Pass a large number for a capsule. */
  radius?: number;
}

export function GlassView({ variant = 'regular', radius, style, children, ...rest }: GlassViewProps) {
  const t = useTheme();
  const m = t.material(variant);
  const borderRadius = radius ?? t.radius.card;

  if (Platform.OS === 'web') {
    return (
      <View
        {...rest}
        // @ts-expect-error — RNW passes through backdropFilter / WebkitBackdropFilter
        style={[
          {
            borderRadius,
            borderWidth: t.hairline,
            borderColor: m.web.borderColor,
            backgroundColor: m.web.backgroundColor,
            backdropFilter: m.web.backdropFilter,
            WebkitBackdropFilter: m.web.backdropFilter,
            boxShadow: m.web.boxShadow,
            overflow: 'hidden',
          },
          style,
        ]}
      >
        {children}
      </View>
    );
  }

  if (BlurView) {
    return (
      <BlurView
        {...rest}
        intensity={m.blurIntensity}
        tint={m.blurTint}
        style={[{ borderRadius, borderWidth: t.hairline, borderColor: m.borderColor, overflow: 'hidden' }, style]}
      >
        <View style={[StyleSheet.absoluteFill, { backgroundColor: m.overlayColor }]} />
        {children}
      </BlurView>
    );
  }

  // No expo-blur installed → opaque tint fallback (still passes the design rules).
  return (
    <View
      {...rest}
      style={[{ borderRadius, borderWidth: t.hairline, borderColor: m.borderColor, backgroundColor: m.overlayColor, overflow: 'hidden' }, style]}
    >
      {children}
    </View>
  );
}
