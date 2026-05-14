import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <div className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-ink/60">
          <span className="size-1 rounded-full bg-ink" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {lede && (
        <p className="mt-6 text-base leading-relaxed text-ink/70 sm:text-lg md:text-xl">
          {lede}
        </p>
      )}
    </div>
  );
}
