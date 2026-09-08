/**
 * Button — four iOS button roles. Tint only ONE primary action per screen
 * (`filled`); everything else is `tinted`, `gray`, or `plain`.
 *
 *   <Button title="Continue" onPress={next} />                    // filled
 *   <Button title="Add Photo" role="tinted" onPress={pick} />
 *   <Button title="Not Now" role="plain" onPress={dismiss} />
 *
 * Held state scales to `theme.pressScale` on a snappy spring (Reanimated), or an
 * opacity dip under Reduce Motion.
 */

import React, { useRef } from 'react';
import { Pressable, StyleSheet, View, AccessibilityInfo, type PressableProps } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { useTheme } from './ThemeProvider';
import { Text } from './Text';

type Role = 'filled' | 'tinted' | 'gray' | 'plain';
type Size = 'large' | 'medium' | 'small';

export interface ButtonProps extends Omit<PressableProps, 'style' | 'children'> {
  title: string;
  role?: Role;
  size?: Size;
  fullWidth?: boolean;
  destructive?: boolean;
}

const heights: Record<Size, number> = { large: 50, medium: 44, small: 34 };
const padding: Record<Size, number> = { large: 20, medium: 16, small: 12 };

export function Button({
  title,
  role = 'filled',
  size = 'large',
  fullWidth,
  destructive,
  disabled,
  onPressIn,
  onPressOut,
  ...rest
}: ButtonProps) {
  const t = useTheme();
  const scale = useSharedValue(1);
  const reduceMotion = useRef(false);
  AccessibilityInfo.isReduceMotionEnabled().then((v) => (reduceMotion.current = v));

  const accent = destructive ? t.color.system.red : t.color.tint;
  const roleStyle = {
    filled: { backgroundColor: accent, color: '#FFFFFF' },
    tinted: { backgroundColor: t.color.fill.tertiary, color: accent },
    gray: { backgroundColor: t.color.fill.secondary, color: t.color.label },
    plain: { backgroundColor: 'transparent', color: accent },
  }[role];

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const press = (to: number) => {
    scale.value = reduceMotion.current
      ? withTiming(1, { duration: 0 })
      : withSpring(to, { duration: t.spring.snappy.reanimated.duration, dampingRatio: t.spring.snappy.reanimated.dampingRatio });
  };

  return (
    <Animated.View style={[animatedStyle, fullWidth && styles.fullWidth]}>
      <Pressable
        {...rest}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityState={{ disabled: !!disabled }}
        onPressIn={(e) => { press(t.pressScale); onPressIn?.(e); }}
        onPressOut={(e) => { press(1); onPressOut?.(e); }}
        style={[
          styles.base,
          {
            height: heights[size],
            paddingHorizontal: padding[size],
            borderRadius: t.radius.control,
            backgroundColor: roleStyle.backgroundColor,
            opacity: disabled ? 0.35 : 1,
          },
          fullWidth && styles.fullWidth,
        ]}
      >
        <View style={styles.center}>
          <Text
            variant={size === 'small' ? 'subheadline' : 'body'}
            emphasized
            style={{ color: roleStyle.color }}
          >
            {title}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: { justifyContent: 'center', alignItems: 'center' },
  center: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  fullWidth: { alignSelf: 'stretch', width: '100%' },
});
