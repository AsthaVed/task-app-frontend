import type { ReactNode } from "react";

export interface ThemeContextType {
    darkMode: boolean,
    toggleTheme: () => void;
}

export interface ThemeProviderProps {
  children: ReactNode;
}