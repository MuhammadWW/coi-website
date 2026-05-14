import { cn } from "@/lib/utils";

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "emerald";
}

/** Inline span that clips a gradient onto its text. */
export function GradientText({
  children,
  className,
  variant = "default",
}: GradientTextProps) {
  return (
    <span
      className={cn(
        variant === "emerald" ? "text-gradient-emerald" : "text-gradient",
        className,
      )}
    >
      {children}
    </span>
  );
}
