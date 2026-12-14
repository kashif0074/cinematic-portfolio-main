import React, { useEffect } from 'react';
import { ThemeContext } from './useTheme';

const noop = () => {};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark');
    root.setAttribute('data-theme', 'light');
    try {
      localStorage.removeItem('portfolio_theme');
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: 'light', isDark: false, toggleTheme: noop, setTheme: noop }}>
      {children}
    </ThemeContext.Provider>
  );
};
