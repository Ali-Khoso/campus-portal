/**
 * Liquid Glass / material tokens.
 *
 * Design rules carried from the liquid-glass skill (WWDC25):
 *  - Glass is the material of the NAVIGATION layer — bars, toolbars, floating
 *    controls. Never the content layer (lists, rows, table cells).
 *  - NEVER glass on glass. Elements sitting on glass use `fill.*` + vibrancy.
 *  - Two variants, never mixed in one interface: Regular (adaptive, use by
 *    default) and Clear (only over media-rich content with a dimming layer).
 *  - Tint only primary actions.
 *
 * Native: render with expo-blur `<BlurView tint=… intensity=… />` (see GlassView).
 * Web (React Native for Web / Tauri): CSS `backdrop-filter` — the `web` blocks below.
 *
 * Pair with: claude-code-apple-skills-main/skills/design/liquid-glass
 */

import type { ColorScheme } from './colors';

export interface MaterialSpec {
  /** expo-blur intensity (0–100) */
  blurIntensity: number;
  /** expo-blur tint name */
  blurTint: 'light' | 'dark' | 'default' | 'systemChromeMaterial' | 'systemUltraThinMaterial';
  /** Fallback / tint layer painted over the blur (native + web). */
  overlayColor: string;
  /** Hairline that catches light on the glass edge. */
  borderColor: string;
  /** CSS for React Native for Web / Tauri. */
  web: {
    backdropFilter: string;
    backgroundColor: string;
    borderColor: string;
    boxShadow: string;
  };
}

type MaterialName = 'regular' | 'thin' | 'ultraThin' | 'clear' | 'chrome';

const materialsLight: Record<MaterialName, MaterialSpec> = {
  regular: {
    blurIntensity: 70, blurTint: 'light',
    overlayColor: 'rgba(255,255,255,0.72)',
    borderColor: 'rgba(255,255,255,0.55)',
    web: {
      backdropFilter: 'blur(20px) saturate(180%)',
      backgroundColor: 'rgba(255,255,255,0.72)',
      borderColor: 'rgba(255,255,255,0.55)',
      boxShadow: '0 1px 12px rgba(0,0,0,0.10), inset 0 0.5px 0 rgba(255,255,255,0.6)',
    },
  },
  thin: {
    blurIntensity: 50, blurTint: 'light',
    overlayColor: 'rgba(255,255,255,0.55)',
    borderColor: 'rgba(255,255,255,0.5)',
    web: {
      backdropFilter: 'blur(14px) saturate(160%)',
      backgroundColor: 'rgba(255,255,255,0.55)',
      borderColor: 'rgba(255,255,255,0.5)',
      boxShadow: '0 1px 8px rgba(0,0,0,0.08)',
    },
  },
  ultraThin: {
    blurIntensity: 30, blurTint: 'light',
    overlayColor: 'rgba(255,255,255,0.44)',
    borderColor: 'rgba(255,255,255,0.4)',
    web: {
      backdropFilter: 'blur(8px) saturate(140%)',
      backgroundColor: 'rgba(255,255,255,0.44)',
      borderColor: 'rgba(255,255,255,0.4)',
      boxShadow: 'none',
    },
  },
  clear: {
    // Only over media with a dimming scrim beneath. No adaptive behavior.
    blurIntensity: 20, blurTint: 'default',
    overlayColor: 'rgba(255,255,255,0.10)',
    borderColor: 'rgba(255,255,255,0.35)',
    web: {
      backdropFilter: 'blur(6px)',
      backgroundColor: 'rgba(255,255,255,0.10)',
      borderColor: 'rgba(255,255,255,0.35)',
      boxShadow: 'none',
    },
  },
  chrome: {
    blurIntensity: 80, blurTint: 'systemChromeMaterial',
    overlayColor: 'rgba(247,247,247,0.80)',
    borderColor: 'rgba(255,255,255,0.5)',
    web: {
      backdropFilter: 'blur(22px) saturate(180%)',
      backgroundColor: 'rgba(247,247,247,0.80)',
      borderColor: 'rgba(0,0,0,0.06)',
      boxShadow: '0 1px 0 rgba(0,0,0,0.06)',
    },
  },
};

const materialsDark: Record<MaterialName, MaterialSpec> = {
  regular: {
    blurIntensity: 70, blurTint: 'dark',
    overlayColor: 'rgba(30,30,32,0.72)',
    borderColor: 'rgba(255,255,255,0.10)',
    web: {
      backdropFilter: 'blur(20px) saturate(180%)',
      backgroundColor: 'rgba(30,30,32,0.72)',
      borderColor: 'rgba(255,255,255,0.10)',
      boxShadow: '0 1px 14px rgba(0,0,0,0.45), inset 0 0.5px 0 rgba(255,255,255,0.08)',
    },
  },
  thin: {
    blurIntensity: 50, blurTint: 'dark',
    overlayColor: 'rgba(30,30,32,0.55)',
    borderColor: 'rgba(255,255,255,0.08)',
    web: {
      backdropFilter: 'blur(14px) saturate(160%)',
      backgroundColor: 'rgba(30,30,32,0.55)',
      borderColor: 'rgba(255,255,255,0.08)',
      boxShadow: '0 1px 10px rgba(0,0,0,0.4)',
    },
  },
  ultraThin: {
    blurIntensity: 30, blurTint: 'dark',
    overlayColor: 'rgba(30,30,32,0.44)',
    borderColor: 'rgba(255,255,255,0.06)',
    web: {
      backdropFilter: 'blur(8px) saturate(140%)',
      backgroundColor: 'rgba(30,30,32,0.44)',
      borderColor: 'rgba(255,255,255,0.06)',
      boxShadow: 'none',
    },
  },
  clear: {
    blurIntensity: 20, blurTint: 'default',
    overlayColor: 'rgba(0,0,0,0.18)',
    borderColor: 'rgba(255,255,255,0.18)',
    web: {
      backdropFilter: 'blur(6px)',
      backgroundColor: 'rgba(0,0,0,0.18)',
      borderColor: 'rgba(255,255,255,0.18)',
      boxShadow: 'none',
    },
  },
  chrome: {
    blurIntensity: 80, blurTint: 'systemChromeMaterial',
    overlayColor: 'rgba(37,37,39,0.80)',
    borderColor: 'rgba(255,255,255,0.10)',
    web: {
      backdropFilter: 'blur(22px) saturate(180%)',
      backgroundColor: 'rgba(37,37,39,0.80)',
      borderColor: 'rgba(255,255,255,0.08)',
      boxShadow: '0 0.5px 0 rgba(255,255,255,0.08)',
    },
  },
};

export const materials = { light: materialsLight, dark: materialsDark } as const;

export const materialFor = (scheme: ColorScheme, name: MaterialName = 'regular') =>
  materials[scheme][name];

/**
 * Scroll edge effect — keeps a floating bar readable over scrolling content.
 * `soft` = gradual fade (iOS default), `hard` = denser with a dividing line (macOS).
 * One per view edge; only where a floating element actually exists.
 */
export const scrollEdgeEffect = {
  soft: (scheme: ColorScheme) => ({
    web: {
      // apply as a mask/gradient on the bar's trailing edge
      background:
        scheme === 'dark'
          ? 'linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0))'
          : 'linear-gradient(to bottom, rgba(255,255,255,0.65), rgba(255,255,255,0))',
    },
  }),
  hardDivider: (scheme: ColorScheme) =>
    scheme === 'dark' ? 'rgba(84,84,88,0.6)' : 'rgba(60,60,67,0.29)',
} as const;
