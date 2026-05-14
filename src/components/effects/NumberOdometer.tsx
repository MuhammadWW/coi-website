"use client";

import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface NumberOdometerProps {
  value: number;
  decimals?: number;
  duration?: number;
  className?: string;
}

/**
 * Smoothly animates a number from 0 to `value` when scrolled into view.
 * Honors prefers-reduced-motion (snaps to final value instantly).
 */
export function NumberOdometer({
  value,
  decimals = 0,
  duration = 1.6,
  className,
}: NumberOdometerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30% 0px" });
  const reduce = useReducedMotion();

  const motionValue = useMotionValue(0);
  const display = useTransform(motionValue, (latest) =>
    Number(latest).toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }),
  );

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      motionValue.set(value);
      return;
    }
    const controls = animate(motionValue, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [inView, value, duration, reduce, motionValue]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      <motion.span>{display}</motion.span>
    </span>
  );
}
