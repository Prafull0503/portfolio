"use client";

import { forwardRef } from "react";
import { motion, type TargetAndTransition, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const variants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "view" (default) animates in once when scrolled into view; "mount" animates immediately, for above-the-fold content like Hero. */
  trigger?: "view" | "mount";
  whileHover?: TargetAndTransition;
}

export const Reveal = forwardRef<HTMLDivElement, RevealProps>(function Reveal(
  { children, className, delay = 0, trigger = "view", whileHover },
  ref,
) {
  const enterProps =
    trigger === "mount"
      ? { initial: "hidden", animate: "visible" }
      : { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-80px" } };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
      whileHover={whileHover}
      {...enterProps}
    >
      {children}
    </motion.div>
  );
});
