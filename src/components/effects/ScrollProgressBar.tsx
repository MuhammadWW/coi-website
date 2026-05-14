"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * A thin gradient bar pinned to the very top of the viewport that fills with
 * the page's scroll progress. Pure decorative — informs the reader of progress.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.4,
  });

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-ink"
      style={{ scaleX }}
    />
  );
}
