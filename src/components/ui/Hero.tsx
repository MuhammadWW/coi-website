import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MeshGradient } from "@/components/effects/MeshGradient";
import { AuroraBackdrop } from "@/components/effects/AuroraBackdrop";
import { HeroBackdrop } from "@/components/effects/HeroBackdrop";
import { SplitTextReveal } from "@/components/effects/SplitTextReveal";
import { RevealOnScroll } from "@/components/effects/RevealOnScroll";

interface HeroProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  actions?: ReactNode;
  backdrop?: "mesh" | "mesh-emerald" | "mesh-violet" | "aurora" | "aurora-emerald" | "aurora-violet";
  className?: string;
  /** "tall" = ~min-h-screen, "medium" = ~80vh, "short" = ~60vh */
  size?: "tall" | "medium" | "short";
  /** Optional content rendered below the subtitle (e.g. secondary stats). */
  children?: ReactNode;
  /** Optional big visual rendered in a right column on desktop. */
  media?: ReactNode;
  /** Optional secondary backdrop layer (e.g. blueprint datacenter illustration). */
  backdropExtra?: "datacenter" | "none";
}

export function Hero({
  eyebrow,
  title,
  highlight,
  subtitle,
  actions,
  backdrop = "mesh",
  className,
  size = "tall",
  children,
  media,
  backdropExtra = "none",
}: HeroProps) {
  const sizeClass =
    size === "tall"
      ? "min-h-[100svh]"
      : size === "medium"
        ? "min-h-[80svh]"
        : "min-h-[60svh]";

  return (
    <section
      className={cn(
        "relative isolate flex w-full overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40",
        media ? "items-center" : "items-end",
        sizeClass,
        className,
      )}
    >
      {backdrop === "mesh" && <MeshGradient />}
      {backdrop === "mesh-emerald" && <MeshGradient variant="emerald" />}
      {backdrop === "mesh-violet" && <MeshGradient variant="violet" />}
      {backdrop === "aurora" && <AuroraBackdrop />}
      {backdrop === "aurora-emerald" && <AuroraBackdrop variant="emerald" />}
      {backdrop === "aurora-violet" && <AuroraBackdrop variant="violet" />}

      {backdropExtra === "datacenter" && <HeroBackdrop intensity={0.55} />}

      <div
        className={cn(
          "relative mx-auto w-full max-w-7xl px-6",
          media &&
            "grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16",
        )}
      >
        <div>
          {eyebrow && (
            <RevealOnScroll>
              <div className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-ink/80">
                <span className="size-1.5 animate-pulse-slow rounded-full bg-ink" />
                {eyebrow}
              </div>
            </RevealOnScroll>
          )}

          <h1
            className={cn(
              "font-display font-semibold leading-[0.95] tracking-[-0.04em] text-ink",
              media
                ? "text-[clamp(2.5rem,5.5vw,5.5rem)]"
                : "text-[clamp(2.75rem,7.5vw,6.75rem)]",
            )}
          >
            <SplitTextReveal text={title} highlight={highlight} />
          </h1>

          {subtitle && (
            <RevealOnScroll delay={0.2} className="mt-8 max-w-2xl">
              <p className="text-lg leading-relaxed text-ink/75 sm:text-xl md:text-2xl">
                {subtitle}
              </p>
            </RevealOnScroll>
          )}

          {actions && (
            <RevealOnScroll delay={0.35} className="mt-10 flex flex-wrap items-center gap-3">
              {actions}
            </RevealOnScroll>
          )}

          {children && <div className="mt-12">{children}</div>}
        </div>

        {media && (
          <RevealOnScroll delay={0.15} className="relative w-full">
            {media}
          </RevealOnScroll>
        )}
      </div>

      {/* scroll cue */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center"
      >
        <div className="flex flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.32em] text-ink/40">
          Scroll
          <span className="block h-8 w-px bg-gradient-to-b from-ink/40 to-transparent" />
        </div>
      </div>
    </section>
  );
}
