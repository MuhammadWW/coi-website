"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/lib/content";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex w-full justify-center px-3 pt-3 sm:px-6 sm:pt-5">
      <motion.div
        animate={{
          width: scrolled ? "min(100%, 56rem)" : "min(100%, 80rem)",
          paddingTop: scrolled ? 8 : 12,
          paddingBottom: scrolled ? 8 : 12,
        }}
        transition={{ type: "spring", stiffness: 220, damping: 28 }}
        className={cn(
          "glass-strong relative flex items-center justify-between rounded-full px-4 sm:px-6",
        )}
      >
        <Link
          href="/"
          className="group flex items-center gap-2 text-sm font-semibold tracking-tight text-ink"
          aria-label="CO+I home"
        >
          <span className="relative inline-flex size-7 items-center justify-center overflow-hidden rounded-full bg-ink">
            <span className="relative font-display text-[11px] font-bold leading-none text-canvas">
              C+
            </span>
          </span>
          <span className="font-display text-base">CO+I</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.filter((l) => l.href !== "/").map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "group relative rounded-full px-3 py-1.5 text-sm transition-colors",
                  active ? "text-ink" : "text-ink/70 hover:text-ink",
                )}
              >
                <span>{l.label}</span>
                <span
                  className={cn(
                    "absolute inset-x-3 -bottom-px h-px origin-left scale-x-0 bg-gradient-to-r from-zinc-700 to-zinc-500 transition-transform duration-300 group-hover:scale-x-100",
                    active && "scale-x-100",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <MagneticButton href="/careers" variant="primary" className="!px-5 !py-2 text-xs">
            Join CO+I
            <ArrowUpRight className="size-3.5" />
          </MagneticButton>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="glass inline-flex size-9 items-center justify-center rounded-full md:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-3 top-20 md:hidden"
          >
            <div className="glass-strong rounded-3xl p-4">
              <ul className="flex flex-col">
                {NAV_LINKS.map((l) => {
                  const active = pathname === l.href;
                  return (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className={cn(
                          "block rounded-2xl px-4 py-3 text-base transition-colors",
                          active
                            ? "bg-white/[0.06] text-ink"
                            : "text-ink/80 hover:bg-ink/[0.04] hover:text-ink",
                        )}
                      >
                        {l.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 px-2 pt-2">
                <Link
                  href="/careers"
                  className="block rounded-full bg-ink px-5 py-3 text-center text-sm font-medium text-canvas"
                >
                  Join CO+I
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
