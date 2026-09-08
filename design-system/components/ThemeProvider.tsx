/**
 * ThemeProvider — resolves the token set for the active color scheme and exposes
 * it through `useTheme()`. Follows the system appearance by default; pass
 * `scheme` to force one (e.g. an in-app appearance setting).
 */

import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { themeFor, type Theme, type ColorScheme } from '../tokens';

const ThemeContext = createContext<Theme>(themeFor('light'));

export interface ThemeProviderProps {
  /** Force a scheme. Omit to follow the OS. */
  scheme?: ColorScheme;
  children: React.ReactNode;
}

export function ThemeProvider({ scheme, children }: ThemeProviderProps) {
  const system = useColorScheme();
  const active: ColorScheme = scheme ?? (system === 'dark' ? 'dark' : 'light');
  const theme = useMemo(() => themeFor(active), [active]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export const useTheme = (): Theme => useContext(ThemeContext);
