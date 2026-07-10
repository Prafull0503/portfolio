"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/app/hooks/useTheme";
import { MoonIcon, SunIcon } from "@/app/components/Icons";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      whileTap={{ scale: 0.9 }}
      className="relative flex size-9 shrink-0 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-900/5 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
    >
      <SunIcon className="size-[18px] rotate-0 scale-100 transition-transform duration-300 ease-out dark:-rotate-90 dark:scale-0" />
      <MoonIcon className="absolute size-[18px] rotate-90 scale-0 transition-transform duration-300 ease-out dark:rotate-0 dark:scale-100" />
      <span className="sr-only">{theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}</span>
    </motion.button>
  );
}
