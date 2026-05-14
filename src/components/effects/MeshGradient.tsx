import { cn } from "@/lib/utils";

interface MeshGradientProps {
  className?: string;
  variant?: "default" | "emerald" | "violet";
}

/**
 * Animated mesh-style gradient backdrop made of three independently drifting
 * blurred radial blobs. Pure CSS — no WebGL — so it streams as part of SSR.
 */
export function MeshGradient({ className, variant = "default" }: MeshGradientProps) {
  const palettes: Record<NonNullable<MeshGradientProps["variant"]>, [string, string, string]> = {
    default: [
      "rgba(15,15,15,0.10)",
      "rgba(15,15,15,0.07)",
      "rgba(15,15,15,0.05)",
    ],
    emerald: [
      "rgba(15,15,15,0.10)",
      "rgba(15,15,15,0.06)",
      "rgba(15,15,15,0.04)",
    ],
    violet: [
      "rgba(15,15,15,0.10)",
      "rgba(15,15,15,0.07)",
      "rgba(15,15,15,0.05)",
    ],
  };

  const [c1, c2, c3] = palettes[variant];

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      <div className="absolute inset-0 bg-canvas" />
      <div className="absolute inset-0 bg-gradient-to-b from-canvas via-transparent to-canvas opacity-100" />
      <div
        className="absolute -left-[20%] -top-[20%] h-[70vmax] w-[70vmax] rounded-full opacity-90 will-change-transform animate-blob-1"
        style={{
          background: `radial-gradient(closest-side, ${c1}, transparent 70%)`,
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute -right-[15%] top-[10%] h-[65vmax] w-[65vmax] rounded-full opacity-90 will-change-transform animate-blob-2"
        style={{
          background: `radial-gradient(closest-side, ${c2}, transparent 70%)`,
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute left-[10%] -bottom-[20%] h-[70vmax] w-[70vmax] rounded-full opacity-80 will-change-transform animate-blob-3"
        style={{
          background: `radial-gradient(closest-side, ${c3}, transparent 70%)`,
          filter: "blur(80px)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-canvas/60 via-transparent to-canvas" />
    </div>
  );
}
