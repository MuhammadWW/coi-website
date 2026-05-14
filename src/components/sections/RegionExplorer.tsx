"use client";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

type RegionsByArea = Record<string, readonly string[]>;

interface RegionExplorerProps {
  regions: RegionsByArea;
}

export function RegionExplorer({ regions }: RegionExplorerProps) {
  const tabs = Object.keys(regions);
  const [active, setActive] = useState(tabs[0]);
  const items = regions[active] ?? [];
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (delta: number) => {
    trackRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <div className="space-y-10">
      {/* Animated tabs */}
      <div className="glass-thin inline-flex items-center gap-1 rounded-full p-1.5">
        {tabs.map((tab) => {
          const isActive = tab === active;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActive(tab)}
              data-cursor="hover"
              className={cn(
                "relative rounded-full px-5 py-2 text-sm font-medium transition-colors",
                isActive ? "text-canvas" : "text-ink/70 hover:text-ink",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="region-tab-indicator"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 320, damping: 30 }
                  }
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          );
        })}
      </div>

      {/* Animated grid for the active tab */}
      <AnimatePresence mode="wait">
        <motion.ul
          key={active}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -16 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((region, i) => (
            <motion.li
              key={region}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: reduce ? 0 : i * 0.025,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass group relative overflow-hidden rounded-2xl p-5 transition-shadow hover:shadow-[0_0_60px_-20px_rgba(15,15,15,0.6)]"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-50"
                style={{
                  background:
                    "radial-gradient(circle, rgba(15,15,15,0.6), transparent 70%)",
                }}
              />
              <div className="flex items-center gap-3">
                <span className="glass-thin inline-flex size-10 items-center justify-center rounded-xl text-zinc-700">
                  <MapPin className="size-4" />
                </span>
                <div>
                  <div className="text-base font-semibold text-ink">
                    {region}
                  </div>
                  <div className="text-xs uppercase tracking-[0.18em] text-ink/50">
                    Live
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>

      {/* Draggable / scrollable infinite carousel of region names */}
      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-xs font-medium uppercase tracking-[0.22em] text-ink/50">
            Drag · swipe · scroll
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Scroll left"
              data-cursor="hover"
              onClick={() => scrollBy(-360)}
              className="glass-thin inline-flex size-9 items-center justify-center rounded-full text-ink/80 hover:text-ink"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Scroll right"
              data-cursor="hover"
              onClick={() => scrollBy(360)}
              className="glass-thin inline-flex size-9 items-center justify-center rounded-full text-ink/80 hover:text-ink"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar -mx-6 flex gap-4 overflow-x-auto scroll-smooth px-6 pb-2"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {[...items, ...items].map((region, i) => (
            <div
              key={`${region}-${i}`}
              className="glass relative w-72 shrink-0 overflow-hidden rounded-3xl p-6"
              style={{ scrollSnapAlign: "start" }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-16 -right-16 h-44 w-44 rounded-full opacity-40 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(15,15,15,0.55), transparent 70%)",
                }}
              />
              <div className="text-xs font-medium uppercase tracking-[0.2em] text-ink/50">
                Region {String(i + 1).padStart(2, "0")}
              </div>
              <div className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink">
                {region}
              </div>
              <div className="mt-3 text-xs text-ink/60">
                {active} · 3 availability zones
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
