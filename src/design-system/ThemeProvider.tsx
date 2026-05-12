import React, { createContext, useContext, useMemo } from 'react';
import { tokens, type ThemeTokens } from './tokens';

const ThemeContext = createContext<ThemeTokens>(tokens);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const value = useMemo(() => tokens, []);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeTokens {
  return useContext(ThemeContext);
}
