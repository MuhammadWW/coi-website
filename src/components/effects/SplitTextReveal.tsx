"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";
import { cn } from "@/lib/utils";

interface SplitTextRevealProps {
  text: string;
  className?: string;
  highlight?: string;
  highlightClassName?: string;
  delay?: number;
}

/**
 * Splits text into words and animates each word rising into place with a
 * staggered delay on mount. The optional `highlight` substring is wrapped in
 * a gradient-text span. Render inside the heading tag of your choice.
 */
export function SplitTextReveal({
  text,
  className,
  highlight,
  highlightClassName = "text-gradient",
  delay = 0,
}: SplitTextRevealProps) {
  const reduce = useReducedMotion();

  const segments = useMemo(() => {
    if (!highlight || !text.includes(highlight)) {
      return [{ text, highlighted: false }];
    }
    const parts = text.split(highlight);
    const result: { text: string; highlighted: boolean }[] = [];
    parts.forEach((part, i) => {
      if (part) result.push({ text: part, highlighted: false });
      if (i < parts.length - 1)
        result.push({ text: highlight, highlighted: true });
    });
    return result;
  }, [text, highlight]);

  const words = useMemo(
    () =>
      segments.flatMap((seg) =>
        seg.text.split(/(\s+)/).map((w) => ({
          text: w,
          highlighted: seg.highlighted,
        })),
      ),
    [segments],
  );

  return (
    <span className={cn("relative inline", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline">
        {words.map((w, i) => {
          if (/^\s+$/.test(w.text)) return <span key={i}>{w.text}</span>;
          return (
            <span
              key={i}
              className="inline-block overflow-hidden pb-[0.12em] align-bottom leading-[1.05]"
            >
              <motion.span
                className={cn(
                  "inline-block",
                  w.highlighted && highlightClassName,
                )}
                initial={reduce ? false : { y: "110%" }}
                animate={reduce ? undefined : { y: "0%" }}
                transition={{
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                  delay: delay + i * 0.05,
                }}
              >
                {w.text}
              </motion.span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
