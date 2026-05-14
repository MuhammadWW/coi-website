"use client";

import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollPinPanel {
  eyebrow?: string;
  title: string;
  body: string;
  accent?: string;
}

interface ScrollPinSectionProps {
  heading: ReactNode;
  panels: ScrollPinPanel[];
  className?: string;
  /** Multiplier on the scroll length per panel. 1.0 = one viewport per panel. */
  panelHeight?: number;
}

/**
 * Apple.com-style storytelling section. The heading and a stage area stay
 * pinned while a sequence of panels cross-fades and scales as the user scrolls.
 */
export function ScrollPinSection({
  heading,
  panels,
  className,
  panelHeight = 1,
}: ScrollPinSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={containerRef}
      className={cn("relative", className)}
      style={{ height: `${panels.length * panelHeight * 100}vh` }}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="relative mx-auto w-full max-w-7xl px-6">
          <div className="mb-10 max-w-2xl">{heading}</div>

          <div className="relative h-[58vh] sm:h-[52vh]">
            {panels.map((panel, index) => (
              <PinPanel
                key={index}
                panel={panel}
                index={index}
                total={panels.length}
                progress={scrollYProgress}
              />
            ))}
          </div>

          <div className="mt-10 flex items-center justify-start gap-2">
            {panels.map((_, index) => (
              <PinDot
                key={index}
                index={index}
                total={panels.length}
                progress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PinPanel({
  panel,
  index,
  total,
  progress,
}: {
  panel: ScrollPinPanel;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();

  const start = index / total;
  const end = (index + 1) / total;
  const fadeIn = start + (end - start) * 0.15;
  const fadeOut = end - (end - start) * 0.15;

  const opacity = useTransform(progress, [start, fadeIn, fadeOut, end], [0, 1, 1, 0]);
  const scale = useTransform(
    progress,
    [start, fadeIn, fadeOut, end],
    [0.94, 1, 1, 0.94],
  );
  const y = useTransform(progress, [start, fadeIn, fadeOut, end], [40, 0, 0, -40]);

  return (
    <motion.div
      style={reduce ? { opacity: index === 0 ? 1 : 0 } : { opacity, scale, y }}
      className="absolute inset-0 flex flex-col justify-center will-change-transform"
    >
      <div className="glass-strong relative overflow-hidden rounded-3xl p-8 sm:p-12">
        <div
          aria-hidden
          className="absolute -top-24 right-0 h-64 w-64 rounded-full opacity-50 blur-3xl"
          style={{
            background:
              panel.accent ??
              "radial-gradient(circle, rgba(15,15,15,0.6), transparent 70%)",
          }}
        />
        {panel.eyebrow && (
          <div className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-ink/60">
            {panel.eyebrow}
          </div>
        )}
        <h3 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
          {panel.title}
        </h3>
        <p className="mt-6 max-w-2xl text-base text-ink/70 sm:text-lg">
          {panel.body}
        </p>
      </div>
    </motion.div>
  );
}

function PinDot({
  index,
  total,
  progress,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(progress, [start, (start + end) / 2, end], [0.25, 1, 0.25]);

  return (
    <motion.div
      style={reduce ? undefined : { opacity }}
      className="h-1 w-10 rounded-full bg-ink"
    />
  );
}
