"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

const SPRING = { stiffness: 150, damping: 15, mass: 0.1 };
const STRENGTH = 0.25;
const MAX_OFFSET = 10;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
}

export function MagneticButton({ children, className }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabledRef = useRef(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  useEffect(() => {
    enabledRef.current = !window.matchMedia("(pointer: coarse)").matches;
  }, []);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (!enabledRef.current || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    x.set(clamp(offsetX * STRENGTH, -MAX_OFFSET, MAX_OFFSET));
    y.set(clamp(offsetY * STRENGTH, -MAX_OFFSET, MAX_OFFSET));
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY, display: "inline-block" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
