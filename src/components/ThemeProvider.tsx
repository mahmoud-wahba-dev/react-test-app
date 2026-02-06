import React, { useEffect, useState, createContext, useContext } from 'react';
type Theme = 'light' | 'dark';
type Direction = 'ltr' | 'rtl';
interface ThemeContextType {
  theme: Theme;
  direction: Direction;
  toggleTheme: () => void;
  toggleDirection: () => void;
}
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
export function ThemeProvider({ children }: {children: React.ReactNode;}) {
  const [theme, setTheme] = useState<Theme>('light');
  const [direction, setDirection] = useState<Direction>('rtl'); // Default to RTL for Saudi market
  useEffect(() => {
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', theme);
    // Apply direction to document
    document.documentElement.setAttribute('dir', direction);
    document.documentElement.lang = direction === 'rtl' ? 'ar' : 'en';
  }, [theme, direction]);
  const toggleTheme = () => {
    setTheme((prev) => prev === 'light' ? 'dark' : 'light');
  };
  const toggleDirection = () => {
    setDirection((prev) => prev === 'rtl' ? 'ltr' : 'rtl');
  };
  return (
    <ThemeContext.Provider
      value={{
        theme,
        direction,
        toggleTheme,
        toggleDirection
      }}>

      {children}
    </ThemeContext.Provider>);

}
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}