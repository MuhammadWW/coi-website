import { cn } from "@/lib/utils";

interface AuroraBackdropProps {
  className?: string;
  variant?: "default" | "emerald" | "violet";
}

/**
 * Slowly rotating aurora-style ribbons. Heavier feel than MeshGradient, used
 * on the Sustainability and Careers heroes.
 */
export function AuroraBackdrop({ className, variant = "default" }: AuroraBackdropProps) {
  const grads: Record<NonNullable<AuroraBackdropProps["variant"]>, string> = {
    default:
      "conic-gradient(from 200deg at 50% 50%, #e4e4e7 0deg, #18181b 100deg, #a1a1aa 200deg, #e4e4e7 360deg)",
    emerald:
      "conic-gradient(from 180deg at 50% 50%, #d4d4d8 0deg, #27272a 110deg, #a1a1aa 220deg, #d4d4d8 360deg)",
    violet:
      "conic-gradient(from 220deg at 50% 50%, #e4e4e7 0deg, #18181b 120deg, #71717a 240deg, #e4e4e7 360deg)",
  };

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      <div className="absolute inset-0 bg-canvas" />
      <div
        className="absolute left-1/2 top-1/2 h-[140vmax] w-[140vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 will-change-transform animate-aurora"
        style={{
          background: grads[variant],
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 h-[80vmax] w-[80vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 will-change-transform animate-spin-slow"
        style={{
          background: grads[variant],
          filter: "blur(120px)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-canvas/70 via-transparent to-canvas" />
    </div>
  );
}
