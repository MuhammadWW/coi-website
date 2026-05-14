"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface InfiniteFeedProps {
  pool: readonly string[];
  /** How many items to show initially. */
  initial?: number;
  /** How many items to append per scroll trigger. */
  step?: number;
  className?: string;
}

/**
 * Append-on-scroll feed using IntersectionObserver. Cycles indefinitely
 * through the provided pool so the user can keep scrolling forever.
 *
 * In reduced-motion mode it renders a static list with a "Load more" button.
 */
export function InfiniteFeed({
  pool,
  initial = 6,
  step = 4,
  className,
}: InfiniteFeedProps) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(initial);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;
    const node = sentinelRef.current;
    if (!node) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setCount((c) => c + step);
        }
      },
      { rootMargin: "300px 0px" },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [reduce, step]);

  const items = Array.from({ length: count }, (_, i) => ({
    key: i,
    text: pool[i % pool.length],
    index: (i % pool.length) + 1,
  }));

  return (
    <div className={cn("relative", className)}>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <motion.li
            key={item.key}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: Math.min(0.05 * (i % 6), 0.3),
            }}
            className="glass relative overflow-hidden rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-ink/50">
              <span className="text-gradient">
                {String(item.index).padStart(2, "0")}
              </span>
              <span className="hairline flex-1 opacity-60" />
              <span>Innovation</span>
            </div>
            <p className="mt-4 text-base leading-relaxed text-ink/85">
              {item.text}
            </p>
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-12 -right-12 h-36 w-36 rounded-full opacity-40 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(15,15,15,0.55), transparent 70%)",
              }}
            />
          </motion.li>
        ))}
      </ul>

      {reduce ? (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setCount((c) => c + step)}
            className="glass rounded-full px-6 py-3 text-sm font-medium text-ink"
          >
            Load more
          </button>
        </div>
      ) : (
        <>
          <div ref={sentinelRef} className="h-px w-full" />
          <div
            aria-hidden
            className="mt-8 flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-ink/40"
          >
            <span className="size-1.5 animate-pulse-slow rounded-full bg-ink" />
            Streaming more
          </div>
        </>
      )}
    </div>
  );
}
