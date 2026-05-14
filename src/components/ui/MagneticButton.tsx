"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  type?: "button" | "submit";
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  /** Range in pixels around the button where the magnetic pull starts. */
  radius?: number;
}

/**
 * A button (or link) whose contents subtly slide toward the cursor when it
 * gets close, then spring back. Pairs nicely with CursorShadow's hover state.
 */
export function MagneticButton({
  children,
  href,
  type = "button",
  variant = "primary",
  className,
  onClick,
  disabled,
  radius = 80,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > radius + Math.max(rect.width, rect.height)) return;
    const strength = 0.35;
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    if (reduce) return;
    x.set(0);
    y.set(0);
  };

  const styles = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors tap-highlight-none select-none",
    variant === "primary" &&
    "bg-ink text-canvas hover:bg-ink-soft shadow-[0_0_40px_-10px_rgba(15,15,15,0.4)]",
    variant === "ghost" &&
      "glass text-ink hover:bg-ink/[0.04]",
    disabled && "pointer-events-none opacity-60",
    className,
  );

  const Inner = (
    <motion.span
      style={reduce ? undefined : { x: sx, y: sy }}
      className="inline-flex items-center gap-2"
    >
      {children}
    </motion.span>
  );

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="inline-block"
      data-cursor="hover"
    >
      {href ? (
        <Link href={href} className={styles}>
          {Inner}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={styles}
        >
          {Inner}
        </button>
      )}
    </motion.div>
  );
}
