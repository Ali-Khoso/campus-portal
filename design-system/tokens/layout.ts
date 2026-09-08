/**
 * Spacing, radius, and hit-target tokens.
 *
 * Spacing is a 4pt grid (Apple lays out on 8pt with 4pt half-steps). Use the named
 * steps, not raw numbers, so rhythm stays consistent across screens.
 *
 * Radius values assume CONTINUOUS corners (the iOS "squircle"). On web, plain
 * `border-radius` is a close-enough approximation; for pixel-faithful corners use a
 * superellipse mask. `concentric()` keeps nested containers sharing a visual center.
 */

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
  /** Default leading/trailing screen margin (20 on regular-width iPad/Mac). */
  screenMargin: 16,
} as const;

export const radius = {
  none: 0,
  xs: 6,
  sm: 8,
  /** Standard control (buttons, text fields, small tiles). */
  control: 10,
  /** Grouped list container / inset cells. */
  group: 10,
  /** Cards and larger tiles. */
  card: 16,
  /** Sheets and large modal surfaces. */
  sheet: 20,
  /** Continuous "capsule" — pass the element height. */
  capsule: 999,
} as const;

/**
 * Inner radius for a container nested inside a parent with `parentRadius`,
 * separated by `pad`. Keeps corners concentric instead of visually off-center.
 */
export const concentric = (parentRadius: number, pad: number, min = 4): number =>
  Math.max(parentRadius - pad, min);

/** Minimum comfortable touch target (points). Never ship a tap area smaller. */
export const hitTarget = 44;

/** Hairline separator thickness — 1 physical pixel. */
export const hairline = 0.5;
