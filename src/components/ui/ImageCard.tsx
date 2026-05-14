import Image from "next/image";
import { cn } from "@/lib/utils";

interface ImageCardProps {
  src: string;
  alt: string;
  eyebrow?: string;
  title: string;
  body?: string;
  className?: string;
  /** Image aspect ratio class. Defaults to 4/3. */
  aspect?: string;
  /** Whether to render a zoom-in hover effect. */
  zoom?: boolean;
}

export function ImageCard({
  src,
  alt,
  eyebrow,
  title,
  body,
  className,
  aspect = "aspect-[4/3]",
  zoom = true,
}: ImageCardProps) {
  return (
    <div
      className={cn(
        "glass group relative flex h-full flex-col overflow-hidden rounded-2xl",
        className,
      )}
    >
      <div className={cn("relative w-full overflow-hidden", aspect)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={cn(
            "object-cover transition-[transform,filter] duration-700 ease-out",
            "grayscale contrast-[1.04]",
            zoom && "group-hover:scale-[1.04]",
          )}
          unoptimized
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/70 via-canvas/0 to-canvas/0" />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/[0.06]" />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {eyebrow && (
          <div className="mb-3 text-[10px] font-medium uppercase tracking-[0.24em] text-ink/45">
            {eyebrow}
          </div>
        )}
        <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          {title}
        </h3>
        {body && (
          <p className="mt-3 text-sm leading-relaxed text-ink/65 sm:text-base">
            {body}
          </p>
        )}
      </div>
    </div>
  );
}
