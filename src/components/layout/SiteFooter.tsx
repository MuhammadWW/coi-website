import Link from "next/link";
import { Globe, MessageCircle, Send, Share2 } from "lucide-react";
import { NAV_LINKS } from "@/lib/content";

const FOOTER_GROUPS = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About CO+I", href: "/about" },
      { label: "Datacenters", href: "/datacenters" },
      { label: "Sustainability", href: "/sustainability" },
    ],
  },
  {
    title: "Engage",
    links: [
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
      { label: "Press", href: "/contact" },
      { label: "Partners", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/contact" },
      { label: "Terms", href: "/contact" },
      { label: "Accessibility", href: "/contact" },
      { label: "Trademarks", href: "/contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden px-6 pb-10 pt-24">
      <div className="glass relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] p-8 sm:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(15,15,15,0.45), transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(15,15,15,0.5), transparent 70%)",
          }}
        />

        <div className="relative grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink"
              aria-label="CO+I home"
            >
              <span className="relative inline-flex size-8 items-center justify-center overflow-hidden rounded-full bg-ink">
                <span className="relative font-display text-xs font-bold leading-none text-canvas">
                  C+
                </span>
              </span>
              <span className="font-display text-lg">CO+I</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/70">
              Cloud Operations + Innovation builds and runs the global
              infrastructure that powers the cloud — at planetary scale, with
              sustainability at the core.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { Icon: Share2, label: "Share" },
                { Icon: MessageCircle, label: "Community" },
                { Icon: Globe, label: "Blog" },
                { Icon: Send, label: "Newsletter" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="glass inline-flex size-9 items-center justify-center rounded-full text-ink/80 transition-colors hover:text-ink"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-ink/50">
                {group.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink/75 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="hairline relative my-10" />

        <div className="relative flex flex-col items-start justify-between gap-4 text-xs text-ink/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} CO+I demo site. Unofficial — not
            affiliated with Microsoft. Designed and developed by{" "}
            <span className="font-medium text-ink/80">Muhammad Wadiwala</span>.
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="transition-colors hover:text-ink"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
