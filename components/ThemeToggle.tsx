"use client";

import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed bottom-28 right-5 z-50 w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-500 hover:scale-110 hover:shadow-xl active:scale-95"
      style={{
        background: theme === "classic"
          ? "linear-gradient(135deg, #0f766e, #d4a853)"
          : "linear-gradient(135deg, #1e3a5f, #f59e0b)",
      }}
      aria-label={`Switch to ${theme === "classic" ? "bold" : "classic"} theme`}
      title={`Switch to ${theme === "classic" ? "Bold & Colorful" : "Classic"} theme`}
    >
      {theme === "classic" ? (
        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ) : (
        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      )}
    </button>
  );
}
