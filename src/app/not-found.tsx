import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { GradientText } from "@/components/ui/GradientText";
import { MeshGradient } from "@/components/effects/MeshGradient";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden px-6">
      <MeshGradient variant="violet" />
      <div className="relative mx-auto w-full max-w-3xl text-center">
        <div className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-ink/80">
          <span className="size-1.5 animate-pulse-slow rounded-full bg-ink" />
          404
        </div>
        <h1 className="font-display text-[clamp(3rem,9vw,7rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-ink">
          <GradientText>Off the network.</GradientText>
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/75 sm:text-xl">
          The page you&rsquo;re looking for isn&rsquo;t in any of our regions. Let&rsquo;s get
          you back to a region that&rsquo;s online.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            data-cursor="hover"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas transition-transform hover:scale-[1.02]"
          >
            Back to home
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/contact"
            data-cursor="hover"
            className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink/[0.08]"
          >
            Tell us what you were looking for
          </Link>
        </div>
      </div>
    </section>
  );
}
