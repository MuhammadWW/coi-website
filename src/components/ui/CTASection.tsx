import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GradientText } from "@/components/ui/GradientText";
import { cn } from "@/lib/utils";

interface CTASectionProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  body?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
}

export function CTASection({
  eyebrow,
  title,
  highlight,
  body,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
  className,
}: CTASectionProps) {
  const renderTitle = () => {
    if (!highlight || !title.includes(highlight)) return title;
    const parts = title.split(highlight);
    return parts.flatMap((part, i) =>
      i < parts.length - 1
        ? [part, <GradientText key={i}>{highlight}</GradientText>]
        : [part],
    );
  };

  return (
    <section className={cn("relative overflow-hidden px-6 py-24 sm:py-32", className)}>
      <div className="glass-strong relative mx-auto flex max-w-6xl flex-col items-start gap-10 overflow-hidden rounded-[2rem] p-10 sm:flex-row sm:items-center sm:justify-between sm:p-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(15,15,15,0.6), transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(15,15,15,0.55), transparent 70%)",
          }}
        />
        <div className="relative max-w-2xl">
          {eyebrow && (
            <div className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-ink/60">
              {eyebrow}
            </div>
          )}
          <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
            {renderTitle()}
          </h2>
          {body && (
            <p className="mt-6 text-base text-ink/70 sm:text-lg">{body}</p>
          )}
        </div>
        <div className="relative flex flex-shrink-0 flex-wrap items-center gap-3">
          <MagneticButton href={ctaHref} variant="primary">
            {ctaLabel}
            <ArrowRight className="size-4" />
          </MagneticButton>
          {secondaryLabel && secondaryHref && (
            <MagneticButton href={secondaryHref} variant="ghost">
              {secondaryLabel}
            </MagneticButton>
          )}
        </div>
      </div>
    </section>
  );
}
