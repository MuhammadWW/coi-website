import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: readonly string[];
  reverse?: boolean;
  speed?: "slow" | "normal" | "fast";
  className?: string;
  separator?: React.ReactNode;
}

/**
 * Infinite-loop horizontal marquee. Doubles the content for a seamless loop.
 * Pauses on hover.
 */
export function Marquee({
  items,
  reverse = false,
  speed = "normal",
  className,
  separator,
}: MarqueeProps) {
  const animClass = reverse
    ? "animate-marquee-reverse"
    : speed === "slow"
      ? "animate-marquee-slow"
      : "animate-marquee";

  const sep = separator ?? (
    <span className="mx-8 inline-block size-1.5 rounded-full bg-ink/30" />
  );

  return (
    <div
      className={cn(
        "group relative flex w-full overflow-hidden",
        "[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className,
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center whitespace-nowrap will-change-transform group-hover:[animation-play-state:paused]",
          animClass,
        )}
      >
        {[0, 1].map((dup) => (
          <ul
            key={dup}
            aria-hidden={dup === 1}
            className="flex shrink-0 items-center"
          >
            {items.map((item, i) => (
              <li
                key={`${dup}-${i}`}
                className="flex items-center text-sm font-medium uppercase tracking-[0.18em] text-ink/70 sm:text-base"
              >
                <span>{item}</span>
                {sep}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
