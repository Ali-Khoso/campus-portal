/**
 * ListSection + ListRow — the iOS grouped/inset list (Settings-style). This is the
 * CONTENT layer: opaque `secondaryGroupedBackground`, never glass. Separators are
 * inset to the text, not full-bleed, and the container has concentric corners.
 *
 *   <ListSection header="General" footer="Used by every screen.">
 *     <ListRow title="Appearance" value="Automatic" onPress={…} />
 *     <ListRow title="Haptics" accessory={<Toggle …/>} />
 *   </ListSection>
 */

import React, { Children, isValidElement } from 'react';
import { View, Pressable, StyleSheet, type ViewProps } from 'react-native';
import { useTheme } from './ThemeProvider';
import { Text, SectionLabel } from './Text';

export interface ListSectionProps extends ViewProps {
  header?: string;
  footer?: string;
  /** false → edge-to-edge grouped style instead of inset cards. */
  inset?: boolean;
}

export function ListSection({ header, footer, inset = true, style, children, ...rest }: ListSectionProps) {
  const t = useTheme();
  const rows = Children.toArray(children).filter(isValidElement);

  return (
    <View style={[{ marginHorizontal: inset ? t.spacing.lg : 0 }, style]} {...rest}>
      {header ? <SectionLabel style={{ marginBottom: t.spacing.xs, marginLeft: inset ? t.spacing.lg : t.spacing.lg }}>{header}</SectionLabel> : null}

      <View
        style={{
          backgroundColor: t.color.secondaryGroupedBackground,
          borderRadius: inset ? t.radius.group : 0,
          overflow: 'hidden',
        }}
      >
        {rows.map((row, i) => (
          <View key={i}>
            {row}
            {i < rows.length - 1 ? (
              <View style={[styles.separator, { backgroundColor: t.color.separator, marginLeft: t.spacing.lg, height: t.hairline }]} />
            ) : null}
          </View>
        ))}
      </View>

      {footer ? (
        <SectionLabel style={{ marginTop: t.spacing.xs, marginLeft: inset ? t.spacing.lg : t.spacing.lg, textTransform: 'none', letterSpacing: 0 }}>
          {footer}
        </SectionLabel>
      ) : null}
    </View>
  );
}

export interface ListRowProps {
  title: string;
  subtitle?: string;
  /** Trailing gray value text (e.g. the current setting). */
  value?: string;
  /** Trailing control — a Toggle, a small Button, etc. Suppresses the chevron. */
  accessory?: React.ReactNode;
  leading?: React.ReactNode;
  onPress?: () => void;
  destructive?: boolean;
}

export function ListRow({ title, subtitle, value, accessory, leading, onPress, destructive }: ListRowProps) {
  const t = useTheme();
  const showChevron = !!onPress && !accessory;

  const body = (
    <View style={[styles.row, { minHeight: t.hitTarget, paddingHorizontal: t.spacing.lg, paddingVertical: t.spacing.sm }]}>
      {leading ? <View style={{ marginRight: t.spacing.md }}>{leading}</View> : null}

      <View style={styles.rowText}>
        <Text variant="body" color={destructive ? 'tint' : 'label'} style={destructive ? { color: t.color.system.red } : undefined}>
          {title}
        </Text>
        {subtitle ? <Text variant="footnote" color="secondaryLabel">{subtitle}</Text> : null}
      </View>

      <View style={styles.rowTrailing}>
        {value ? <Text variant="body" color="secondaryLabel">{value}</Text> : null}
        {accessory}
        {showChevron ? <Chevron color={t.color.tertiaryLabel} /> : null}
      </View>
    </View>
  );

  if (!onPress) return body;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [{ backgroundColor: pressed ? t.color.fill.quaternary : 'transparent' }]}
    >
      {body}
    </Pressable>
  );
}

/** Minimal chevron — swap for an <Icon name="chevron.right" /> once icons are wired. */
function Chevron({ color }: { color: string }) {
  return (
    <View style={{ width: 7, height: 12, marginLeft: 6 }}>
      <View style={{ position: 'absolute', width: 9, height: 1.5, backgroundColor: color, top: 4, left: -1, transform: [{ rotate: '45deg' }] }} />
      <View style={{ position: 'absolute', width: 9, height: 1.5, backgroundColor: color, top: 9, left: -1, transform: [{ rotate: '-45deg' }] }} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  rowText: { flex: 1, gap: 1 },
  rowTrailing: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  separator: {},
});
