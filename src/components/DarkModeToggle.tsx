import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function DarkModeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className="w-11 h-11 flex items-center justify-center rounded-lg border border-[#DFE1E6] dark:border-[#2C3E5D] bg-white dark:bg-[#1C2A43] text-[#172B4D] dark:text-[#A5ADBA] hover:bg-[#F4F5F7] dark:hover:bg-[#243450] transition-colors touch-target"
      aria-label="Toggle dark mode"
    >
      {theme === 'light' ? <Moon size={20} strokeWidth={2} /> : <Sun size={20} strokeWidth={2} />}
    </button>
  );
}
