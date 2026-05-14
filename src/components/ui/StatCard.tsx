import { cn } from "@/lib/utils";
import { NumberOdometer } from "@/components/effects/NumberOdometer";

interface StatCardProps {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
  className?: string;
}

export function StatCard({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  label,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "glass relative overflow-hidden rounded-3xl p-6 sm:p-8",
        className,
      )}
    >
      <div className="font-display text-5xl font-semibold leading-none tracking-tight text-ink sm:text-6xl">
        {prefix}
        <NumberOdometer value={value} decimals={decimals} />
        <span className="text-gradient">{suffix}</span>
      </div>
      <div className="mt-4 text-sm font-medium uppercase tracking-[0.18em] text-ink/60">
        {label}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-12 -right-12 h-36 w-36 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(15,15,15,0.45), transparent 70%)",
        }}
      />
    </div>
  );
}
