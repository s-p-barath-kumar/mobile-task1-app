// src/context/ThemeContext.tsx
import React, { createContext, useState, ReactNode } from "react";
import { LightTheme, DarkTheme, Theme } from "../theme/themes";

interface ThemeContextProps {
  theme: Theme;
  toggleTheme: () => void;
  isDark: boolean;
}

export const ThemeContext = createContext<ThemeContextProps>({
  theme: LightTheme,
  toggleTheme: () => {},
  isDark: false,
});

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  
  const toggleTheme = () => {
    console.log("isDark", isDark)
    setIsDark(!isDark);
  }
  return (
    <ThemeContext.Provider value={{ theme: isDark ? DarkTheme : LightTheme, toggleTheme, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
};
