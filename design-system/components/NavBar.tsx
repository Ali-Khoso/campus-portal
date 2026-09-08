/**
 * NavBar — large-title navigation bar. Glass (navigation layer). The title
 * collapses from Large Title to inline as `scrollY` passes the large-title block,
 * and a scroll edge effect + hairline fade in to separate the bar from content.
 *
 *   <NavBar title="Library" scrollY={scrollY} trailing={<Button role="plain" .../>} />
 *
 * `scrollY` is a Reanimated shared value from an Animated.ScrollView onScroll.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, interpolate, Extrapolation, type SharedValue } from 'react-native-reanimated';
import { useTheme } from './ThemeProvider';
import { GlassView } from './GlassView';
import { Text } from './Text';

const LARGE_TITLE_HEIGHT = 52;
const BAR_HEIGHT = 44;

export interface NavBarProps {
  title: string;
  scrollY?: SharedValue<number>;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  /** top safe-area inset from react-native-safe-area-context */
  topInset?: number;
}

export function NavBar({ title, scrollY, leading, trailing, topInset = 0 }: NavBarProps) {
  const t = useTheme();

  const collapsed = useAnimatedStyle(() => {
    const y = scrollY?.value ?? 0;
    return { opacity: interpolate(y, [LARGE_TITLE_HEIGHT - 16, LARGE_TITLE_HEIGHT], [0, 1], Extrapolation.CLAMP) };
  });
  const large = useAnimatedStyle(() => {
    const y = scrollY?.value ?? 0;
    return {
      opacity: interpolate(y, [0, LARGE_TITLE_HEIGHT], [1, 0], Extrapolation.CLAMP),
      transform: [{ translateY: interpolate(y, [0, LARGE_TITLE_HEIGHT], [0, -8], Extrapolation.CLAMP) }],
    };
  });
  const chrome = useAnimatedStyle(() => {
    const y = scrollY?.value ?? 0;
    return { opacity: interpolate(y, [0, LARGE_TITLE_HEIGHT], [0, 1], Extrapolation.CLAMP) };
  });

  return (
    <View style={[styles.wrap, { paddingTop: topInset }]} pointerEvents="box-none">
      <Animated.View style={[StyleSheet.absoluteFill, chrome]}>
        <GlassView variant="chrome" radius={0} style={StyleSheet.absoluteFill} />
        <View style={[styles.hairline, { backgroundColor: t.color.separator, height: t.hairline }]} />
      </Animated.View>

      <View style={[styles.bar, { height: BAR_HEIGHT }]}>
        <View style={styles.side}>{leading}</View>
        <Animated.View style={collapsed}>
          <Text variant="headline">{title}</Text>
        </Animated.View>
        <View style={[styles.side, styles.sideEnd]}>{trailing}</View>
      </View>

      <Animated.View style={[styles.largeTitle, { height: LARGE_TITLE_HEIGHT, paddingHorizontal: t.spacing.lg }, large]}>
        <Text variant="largeTitle" emphasized>{title}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 },
  bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 },
  side: { minWidth: 60, flexDirection: 'row', alignItems: 'center' },
  sideEnd: { justifyContent: 'flex-end' },
  largeTitle: { justifyContent: 'flex-end', paddingBottom: 6 },
  hairline: { position: 'absolute', left: 0, right: 0, bottom: 0 },
});
