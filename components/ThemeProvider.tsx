"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Theme = "classic" | "bold";

const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
}>({ theme: "classic", toggleTheme: () => {} });

export const useTheme = () => useContext(ThemeContext);

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("classic");

  useEffect(() => {
    const saved = localStorage.getItem("site-theme") as Theme | null;
    if (saved === "bold") {
      setTheme("bold");
      document.documentElement.setAttribute("data-theme", "bold");
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "classic" ? "bold" : "classic";
    setTheme(next);
    if (next === "bold") {
      document.documentElement.setAttribute("data-theme", "bold");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    localStorage.setItem("site-theme", next);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
