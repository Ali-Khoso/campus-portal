/**
 * Motion tokens — springs first, curves only for fades and progress.
 *
 * From the animation-patterns skill:
 *  - Springs for anything interactive/physical; they preserve velocity when
 *    retargeted mid-flight. Linear / easeInOut only for opacity and progress.
 *  - No UI-feedback animation over ~0.5s. Longer only for ambient/decorative.
 *  - Always provide a non-motion path for Reduce Motion.
 *
 * Parameters use Apple's Gen-3 model: { duration, bounce }.
 *  bounce  0    = no overshoot (critically damped)
 *  bounce  0.15 = subtle, "snappy"
 *  bounce  0.3  = playful, "bouncy"
 *
 * Pair with: claude-code-apple-skills-main/skills/design/animation-patterns
 */

export interface SpringToken {
  duration: number; // seconds
  bounce: number; // -1..1
  /** react-native-reanimated withSpring config equivalent. */
  reanimated: { duration: number; dampingRatio: number };
  /** CSS transition timing-function approximating the spring (web / Tauri). */
  cssEasing: string;
}

const spring = (duration: number, bounce: number, dampingRatio: number, cssEasing: string): SpringToken => ({
  duration,
  bounce,
  reanimated: { duration: Math.round(duration * 1000), dampingRatio },
  cssEasing,
});

export const springs = {
  /** Apple `.smooth` — gentle settle, no bounce. Default for layout changes. */
  smooth: spring(0.5, 0, 1.0, 'linear(0,0.006,0.025,0.101,0.22,0.395,0.565,0.715,0.83,0.911,0.96,0.987,1)'),
  /** Apple `.snappy` — quick with a subtle bounce. Default for controls & taps. */
  snappy: spring(0.3, 0.15, 0.85, 'linear(0,0.05,0.2,0.46,0.73,0.92,1.02,1.05,1.04,1.01,1)'),
  /** Apple `.bouncy` — playful. Celebrations, pull-to-refresh, confirmations. */
  bouncy: spring(0.5, 0.3, 0.7, 'linear(0,0.03,0.16,0.4,0.69,0.94,1.09,1.13,1.09,1.02,0.98,0.99,1)'),
} as const;

export type SpringName = keyof typeof springs;

/** Timing curves — fades, cross-dissolves, determinate progress only. */
export const curves = {
  fadeIn: { duration: 200, easing: 'cubic-bezier(0.0, 0.0, 0.2, 1)' },
  fadeOut: { duration: 150, easing: 'cubic-bezier(0.4, 0.0, 1, 1)' },
  standard: { duration: 250, easing: 'cubic-bezier(0.4, 0.0, 0.2, 1)' },
} as const;

/** Press feedback — scale a control receives while held. */
export const pressScale = 0.96;

/**
 * Reduce Motion swap. When the OS flag is on, replace spring translation/scale
 * with an opacity cross-fade and skip parallax.
 */
export const reducedMotionFallback = { duration: 150, easing: 'linear' } as const;
