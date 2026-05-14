"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";

const subscribeMedia = (query: string) => (callback: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(query);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
};

const getMediaSnapshot = (query: string) => () =>
  typeof window === "undefined"
    ? false
    : window.matchMedia(query).matches;

const getServerSnapshot = () => false;

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    subscribeMedia(query),
    getMediaSnapshot(query),
    getServerSnapshot,
  );
}

/**
 * A soft, blurry shadow that follows the cursor with spring lag.
 * The system cursor stays visible — this just adds a glow trail behind it.
 *
 * - Hidden on touch devices and when the user prefers reduced motion.
 * - Expands when hovering elements with [data-cursor="hover"].
 */
export function CursorShadow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);

  const springX = useSpring(x, { stiffness: 130, damping: 18, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 130, damping: 18, mass: 0.6 });

  const supportsHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const enabled = supportsHover && !reduce;

  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const handleOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, [role='button'], [data-cursor='hover'], input, textarea, select, label",
      );
      setHovering(Boolean(interactive));
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerover", handleOver, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleOver);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] -translate-x-1/2 -translate-y-1/2 mix-blend-multiply"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        className="rounded-full"
        animate={{
          width: hovering ? 220 : 130,
          height: hovering ? 220 : 130,
          opacity: hovering ? 0.45 : 0.28,
        }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        style={{
          background:
            "radial-gradient(circle at center, rgba(15,15,15,0.6) 0%, rgba(15,15,15,0.32) 35%, rgba(15,15,15,0.15) 60%, transparent 75%)",
          filter: "blur(28px)",
        }}
      />
    </motion.div>
  );
}
