"use client";

import { useEffect, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { navLinks, siteConfig } from "@/app/lib/config";
import { CloseIcon, MenuIcon } from "@/app/components/Icons";
import { useActiveSection } from "@/app/hooks/useActiveSection";
import { MagneticButton } from "@/app/components/motion";
import { ThemeToggle } from "./ThemeToggle";

const underlineVariants: Variants = {
  rest: { scaleX: 0 },
  hover: { scaleX: 1 },
};

// Stable reference across renders so useActiveSection's effect doesn't re-subscribe every render.
const sectionIds = navLinks.map((link) => link.href.slice(1));

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled
          ? "border-b border-zinc-900/5 bg-white/70 backdrop-blur-md dark:border-white/10 dark:bg-black/60"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <motion.a
          href="#top"
          className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white"
          onClick={() => setOpen(false)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          {siteConfig.name}
          <span className="text-indigo-500">.</span>
        </motion.a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <li key={link.href}>
                <motion.a
                  href={link.href}
                  data-active={isActive}
                  initial="rest"
                  animate={isActive ? "hover" : "rest"}
                  whileHover="hover"
                  className={`relative text-sm font-medium transition-colors hover:text-zinc-900 dark:hover:text-white ${
                    isActive ? "text-zinc-900 dark:text-white" : "text-zinc-600 dark:text-zinc-300"
                  }`}
                >
                  {link.label}
                  <motion.span
                    variants={underlineVariants}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute -bottom-1 left-0 h-px w-full origin-left bg-indigo-500 dark:bg-indigo-400"
                  />
                </motion.a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <MagneticButton>
            <motion.a
              href="#contact"
              className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Let&apos;s talk
            </motion.a>
          </MagneticButton>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <motion.button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            whileTap={{ scale: 0.9 }}
            className="flex size-9 items-center justify-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-900/5 dark:text-zinc-200 dark:hover:bg-white/10"
          >
            {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </motion.button>
        </div>
      </nav>

      <div
        className={`overflow-hidden transition-[max-height] duration-300 ease-in-out md:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-1 border-t border-zinc-900/5 bg-white px-6 py-4 dark:border-white/10 dark:bg-black">
          {navLinks.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-zinc-900/5 dark:hover:bg-white/10 ${
                    isActive
                      ? "bg-zinc-900/5 text-zinc-900 dark:bg-white/10 dark:text-white"
                      : "text-zinc-700 dark:text-zinc-200"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
          <li className="pt-2">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-zinc-900 px-4 py-2 text-center text-sm font-medium text-white dark:bg-white dark:text-zinc-900"
            >
              Let&apos;s talk
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
