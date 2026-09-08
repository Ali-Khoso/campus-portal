/**
 * Toggle — iOS switch. Green when on, spring thumb travel, snappy timing.
 *
 *   <Toggle value={haptics} onValueChange={setHaptics} />
 */

import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useTheme } from './ThemeProvider';

const W = 51;
const H = 31;
const THUMB = 27;
const TRAVEL = W - THUMB - 4;

export interface ToggleProps {
  value: boolean;
  onValueChange: (v: boolean) => void;
  disabled?: boolean;
}

export function Toggle({ value, onValueChange, disabled }: ToggleProps) {
  const t = useTheme();
  const cfg = { duration: t.spring.snappy.reanimated.duration, dampingRatio: t.spring.snappy.reanimated.dampingRatio };

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: withSpring(value ? t.color.system.green : t.color.fill.primary, cfg) as unknown as string,
  }));
  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: withSpring(value ? TRAVEL : 0, cfg) }],
  }));

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled: !!disabled }}
      onPress={() => !disabled && onValueChange(!value)}
      style={{ opacity: disabled ? 0.4 : 1 }}
      hitSlop={8}
    >
      <Animated.View style={[styles.track, trackStyle]}>
        <Animated.View style={[styles.thumb, thumbStyle]} />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: { width: W, height: H, borderRadius: H / 2, padding: 2, justifyContent: 'center' },
  thumb: {
    width: THUMB,
    height: THUMB,
    borderRadius: THUMB / 2,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
});
