import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('homelike-theme') || 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('homelike-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle traditional paper theme"
      className="w-9 h-9 rounded-full border border-theme-ink dark:border-[#ede3cd] bg-theme-paper-light dark:bg-[#1c2027] text-theme-ink dark:text-[#ede3cd] flex items-center justify-center cursor-pointer transition-all hover:scale-105 hover:border-theme-terracotta relative overflow-hidden group shadow-[2px_2px_0px_var(--color-theme-ink)] dark:shadow-[2px_2px_0px_rgba(237,227,205,0.2)]"
    >
      <div className="absolute inset-0 halftone-bg pointer-events-none opacity-5 dark:opacity-10" />
      
      {theme === 'light' ? (
        <Moon className="w-4 h-4 text-theme-terracotta group-hover:rotate-12 transition-transform duration-300" />
      ) : (
        <Sun className="w-4 h-4 text-theme-mustard group-hover:rotate-45 transition-transform duration-500" />
      )}
    </button>
  );
}
