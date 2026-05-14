"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees. */
  maxTilt?: number;
  /** Show a cursor-tracked spotlight inside the card. */
  spotlight?: boolean;
  spotlightColor?: string;
  intensity?: "thin" | "default" | "strong";
}

/**
 * 3D perspective tilt that follows the cursor, with an optional radial
 * spotlight that tracks the pointer. Reduced-motion users get a static card.
 */
export function TiltCard({
  children,
  className,
  maxTilt = 8,
  spotlight = true,
  spotlightColor = "rgba(15,15,15,0.35)",
  intensity = "default",
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const rotateX = useSpring(0, { stiffness: 200, damping: 18, mass: 0.4 });
  const rotateY = useSpring(0, { stiffness: 200, damping: 18, mass: 0.4 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 2 * maxTilt);
    rotateX.set(-(py - 0.5) * 2 * maxTilt);
    node.style.setProperty("--mx", `${px * 100}%`);
    node.style.setProperty("--my", `${py * 100}%`);
  };

  const handleLeave = () => {
    if (reduce) return;
    rotateX.set(0);
    rotateY.set(0);
  };

  const intensityClass =
    intensity === "thin"
      ? "glass-thin"
      : intensity === "strong"
        ? "glass-strong"
        : "glass";

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={
        reduce
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: "preserve-3d",
            }
      }
      className={cn(
        intensityClass,
        "group relative overflow-hidden rounded-3xl will-change-transform",
        className,
      )}
    >
      {spotlight && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${spotlightColor}, transparent 60%)`,
          }}
        />
      )}
      <div className="relative" style={{ transform: "translateZ(0.01px)" }}>
        {children}
      </div>
    </motion.div>
  );
}
