import Image from "next/image";
import { cn } from "@/lib/utils";

export interface CollageTile {
  src: string;
  alt: string;
  eyebrow?: string;
}

interface HeroImageCollageProps {
  tiles: [CollageTile, CollageTile, CollageTile];
  className?: string;
  /** Soft glow tint behind the collage. */
  glow?: string;
  /** Decorative caption shown over front-most tile. */
  caption?: string;
}

export function HeroImageCollage({
  tiles,
  className,
  glow = "rgba(15,15,15,0.18)",
  caption,
}: HeroImageCollageProps) {
  const [a, b, c] = tiles;

  const tileImg = (t: CollageTile, sizes: string) => (
    <>
      <Image
        src={t.src}
        alt={t.alt}
        fill
        sizes={sizes}
        className="object-cover grayscale contrast-[1.05] transition-transform duration-700 ease-out"
        unoptimized
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/40 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/[0.08]" />
      {t.eyebrow && (
        <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-canvas/70 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-ink/70 backdrop-blur-md">
          <span className="size-1 rounded-full bg-ink/70" />
          {t.eyebrow}
        </div>
      )}
    </>
  );

  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[560px]",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] opacity-50 blur-3xl"
        style={{
          background: `radial-gradient(closest-side, ${glow}, transparent 72%)`,
        }}
      />

      {/* Mobile / tablet layout: tidy 3-tile grid, no aggressive rotation */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:hidden">
        <div className="glass relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl">
          {tileImg(a, "(min-width:640px) 80vw, 90vw")}
        </div>
        <div className="glass relative aspect-square overflow-hidden rounded-2xl">
          {tileImg(b, "(min-width:640px) 40vw, 45vw")}
        </div>
        <div className="glass relative aspect-square overflow-hidden rounded-2xl">
          {tileImg(c, "(min-width:640px) 40vw, 45vw")}
        </div>
      </div>

      {/* Desktop layout: overlapping tilted stack inside a reserved area */}
      <div className="relative hidden aspect-[5/6] lg:block">
        <div className="group/tile1 absolute left-0 top-[8%] w-[58%]">
          <div className="glass relative aspect-[3/4] overflow-hidden rounded-2xl shadow-[0_20px_60px_-20px_rgba(15,15,15,0.35)] transition-all duration-700 ease-out -rotate-[6deg] group-hover/tile1:-rotate-[3deg]">
            {tileImg(a, "32vw")}
          </div>
        </div>

        <div className="group/tile2 absolute right-0 top-0 w-[60%]">
          <div className="glass relative aspect-[3/4] overflow-hidden rounded-2xl shadow-[0_20px_60px_-20px_rgba(15,15,15,0.35)] transition-all duration-700 ease-out rotate-[5deg] group-hover/tile2:rotate-[2deg]">
            {tileImg(b, "32vw")}
          </div>
        </div>

        <div className="group/tile3 absolute bottom-0 left-[14%] w-[74%]">
          <div className="glass relative aspect-[5/4] overflow-hidden rounded-2xl shadow-[0_30px_80px_-25px_rgba(15,15,15,0.45)] transition-all duration-700 ease-out -rotate-[2deg] group-hover/tile3:rotate-[0deg] group-hover/tile3:scale-[1.015]">
            {tileImg(c, "42vw")}
            {caption && (
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                <span className="font-display text-base font-semibold leading-tight text-ink drop-shadow-sm sm:text-lg">
                  {caption}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-ink/55">
                  CO+I
                </span>
              </div>
            )}
          </div>
        </div>

        {/* corner accents */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-2 -top-2 size-3 rounded-full border border-ink/30"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-2 -right-2 size-3 rounded-full border border-ink/30"
        />
      </div>
    </div>
  );
}
