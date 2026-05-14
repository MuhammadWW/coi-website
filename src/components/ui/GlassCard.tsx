import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  /** "thin" for very subtle, "default" for standard, "strong" for elevated. */
  intensity?: "thin" | "default" | "strong";
  as?: "div" | "article" | "section";
}

export function GlassCard({
  children,
  className,
  intensity = "default",
  as: Tag = "div",
  ...rest
}: GlassCardProps) {
  const intensityClass =
    intensity === "thin"
      ? "glass-thin"
      : intensity === "strong"
        ? "glass-strong"
        : "glass";
  return (
    <Tag
      className={cn(
        intensityClass,
        "relative overflow-hidden rounded-3xl",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
