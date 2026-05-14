import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { TiltCard } from "@/components/ui/TiltCard";

interface FeatureCardProps {
  title: string;
  body: string;
  /** Optional Tailwind classes for grid placement (e.g. "md:col-span-2"). */
  span?: string;
  /** Optional Tailwind gradient classes for the accent corner glow. */
  accent?: string;
  className?: string;
  index?: number;
  /** Optional icon rendered prominently at the top of the card. */
  icon?: LucideIcon;
}

export function FeatureCard({
  title,
  body,
  span,
  accent = "from-zinc-700 to-zinc-500",
  className,
  index,
  icon: Icon,
}: FeatureCardProps) {
  return (
    <TiltCard className={cn("h-full p-7 sm:p-8", span, className)}>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-60 blur-3xl bg-gradient-to-br",
          accent,
        )}
      />
      <div className="flex items-start justify-between gap-4">
        {Icon ? (
          <div className="glass-thin inline-flex size-12 items-center justify-center rounded-2xl text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
            <Icon className="size-5" />
          </div>
        ) : (
          <span />
        )}
        {typeof index === "number" && (
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-ink/35">
            {String(index + 1).padStart(2, "0")}
          </div>
        )}
      </div>
      <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        {title}
      </h3>
      <p className="mt-4 max-w-md text-base leading-relaxed text-ink/70">
        {body}
      </p>
    </TiltCard>
  );
}
