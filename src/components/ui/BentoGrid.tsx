import { cn } from "@/lib/utils";

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
  cols?: 2 | 3;
}

/**
 * Apple-style asymmetric grid. Children supply their own `col-span-*` /
 * `row-span-*` classes through their own className (e.g. `md:col-span-2`).
 */
export function BentoGrid({ children, className, cols = 3 }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid auto-rows-[minmax(180px,auto)] gap-4 sm:gap-5",
        cols === 3
          ? "grid-cols-1 md:grid-cols-3"
          : "grid-cols-1 md:grid-cols-2",
        className,
      )}
    >
      {children}
    </div>
  );
}
