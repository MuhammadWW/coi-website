import type { Metadata } from "next";
import { ArrowRight, Leaf, ShieldCheck, Scale } from "lucide-react";

import { Hero } from "@/components/ui/Hero";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { ImageCard } from "@/components/ui/ImageCard";
import { CTASection } from "@/components/ui/CTASection";
import { HeroImageCollage } from "@/components/ui/HeroImageCollage";
import { RevealOnScroll } from "@/components/effects/RevealOnScroll";
import { ABOUT_PILLARS, ABOUT_TIMELINE } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Cloud Operations + Innovation builds and runs the global infrastructure that powers Microsoft's cloud — built on trust, scale, and sustainability.",
};

const PILLAR_ICONS = {
  shield: ShieldCheck,
  scale: Scale,
  leaf: Leaf,
} as const;

const PEOPLE_GALLERY = [
  {
    src: "https://picsum.photos/seed/coi-people-site/800/900?grayscale",
    eyebrow: "Site engineering",
    title: "From greenfield to first packet.",
    body: "Our site teams shepherd a region from raw land through commissioning — managing thousands of trades, every weather condition, and the world's most ambitious build schedules.",
  },
  {
    src: "https://picsum.photos/seed/coi-people-hardware/800/900?grayscale",
    eyebrow: "Hardware design",
    title: "Custom silicon, every layer.",
    body: "Boards, racks, cooling loops, and AI accelerators — designed in-house so the bits and the watts behave exactly the way Azure needs them to.",
  },
  {
    src: "https://picsum.photos/seed/coi-people-energy/800/900?grayscale",
    eyebrow: "Energy operations",
    title: "Buying the future grid into existence.",
    body: "Long-term renewable PPAs, on-site generation, and grid-balancing partnerships that bring new clean energy online — not just procure what's already there.",
  },
  {
    src: "https://picsum.photos/seed/coi-people-platform/800/900?grayscale",
    eyebrow: "Platform software",
    title: "Software that runs metal.",
    body: "Control planes, telemetry pipelines, and self-healing automation that turn a million components into a single, declarative cloud surface.",
  },
];

const FIELD_MOMENTS = [
  {
    src: "https://picsum.photos/seed/coi-field-control/900/700?grayscale",
    eyebrow: "Control room",
    title: "Eyes on every region, around the clock.",
    body: "A fleet-wide control surface — telemetry from every rack, every breaker, every coolant loop, watched by humans the metal already trusts.",
  },
  {
    src: "https://picsum.photos/seed/coi-field-tunnel/900/700?grayscale",
    eyebrow: "Network spine",
    title: "Lit fiber, end to end.",
    body: "Subsea cables. Long-haul terrestrial routes. Metro rings. We light fiber for our own latency budget — not someone else's.",
  },
  {
    src: "https://picsum.photos/seed/coi-field-construction/900/700?grayscale",
    eyebrow: "On the build",
    title: "Pouring the next gigawatt of cloud.",
    body: "Concrete, steel, switchgear. A new region starts as a hole in the ground and ends with the first byte of customer traffic.",
  },
  {
    src: "https://picsum.photos/seed/coi-field-rack/900/700?grayscale",
    eyebrow: "Rack & stack",
    title: "From design to dressed in days.",
    body: "Rack designs validated in our own labs, replicated by automation in the field. Cabling that passes a white-glove walkthrough.",
  },
  {
    src: "https://picsum.photos/seed/coi-field-substation/900/700?grayscale",
    eyebrow: "Energy",
    title: "We engineer the grid we draw from.",
    body: "Substations, on-site batteries, microgrids. Designed to keep regions live during the worst day a utility has ever had.",
  },
  {
    src: "https://picsum.photos/seed/coi-field-lab/900/700?grayscale",
    eyebrow: "Materials lab",
    title: "The chemistry of cooler, denser racks.",
    body: "Liquid loops, novel dielectrics, and recyclable materials that ratchet density up and water draw down — every generation.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="About CO+I"
        title="The team behind every cloud workload."
        highlight="every cloud workload."
        subtitle="We're the engineers, operators, and builders who design, deliver, and run the infrastructure that powers Microsoft's cloud — and trillions of decisions a day made on top of it."
        actions={
          <MagneticButton href="/careers" variant="primary">
            Build with us
            <ArrowRight className="size-4" />
          </MagneticButton>
        }
        backdrop="mesh-violet"
        backdropExtra="datacenter"
        media={
          <HeroImageCollage
            tiles={[
              {
                src: "https://picsum.photos/seed/coi-hero-about-a/700/900?grayscale",
                alt: "Engineer reviewing blueprints in a server hall",
                eyebrow: "Inside the build",
              },
              {
                src: "https://picsum.photos/seed/coi-hero-about-b/700/900?grayscale",
                alt: "Operators monitoring fleet telemetry on multi-screen wall",
                eyebrow: "Always on",
              },
              {
                src: "https://picsum.photos/seed/coi-hero-about-c/900/720?grayscale",
                alt: "Wide aerial view of a CO+I datacenter campus at dawn",
                eyebrow: "The campus",
              },
            ]}
            caption="The people running the cloud."
          />
        }
      />

      <section className="relative px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2">
            <RevealOnScroll>
              <TiltCard className="h-full p-8 sm:p-10">
                <div className="text-xs font-medium uppercase tracking-[0.22em] text-ink/50">
                  Mission
                </div>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-4xl">
                  Make cloud computing trustworthy,{" "}
                  <GradientText>infinite, and clean.</GradientText>
                </h2>
                <p className="mt-6 text-base leading-relaxed text-ink/75">
                  We exist to make hyperscale cloud feel inevitable — always
                  available, secure by default, and engineered against the
                  ceiling of what physics and sustainability allow.
                </p>
              </TiltCard>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1}>
              <TiltCard className="h-full p-8 sm:p-10">
                <div className="text-xs font-medium uppercase tracking-[0.22em] text-ink/50">
                  Vision
                </div>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-4xl">
                  A world where compute{" "}
                  <GradientText>nets out positive.</GradientText>
                </h2>
                <p className="mt-6 text-base leading-relaxed text-ink/75">
                  Where every region we operate gives back more than it takes —
                  in carbon, water, ecosystems, and economic opportunity for
                  the communities around it.
                </p>
              </TiltCard>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="relative px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="The pillars"
              title={
                <>
                  Three principles.{" "}
                  <GradientText>Every decision.</GradientText>
                </>
              }
              lede="From a single bolt of construction steel to a continent-spanning network, our work is shaped by three commitments that never bend."
            />
          </RevealOnScroll>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {ABOUT_PILLARS.map((p, i) => {
              const Icon = PILLAR_ICONS[p.icon as keyof typeof PILLAR_ICONS];
              return (
                <RevealOnScroll key={p.title} delay={i * 0.08}>
                  <TiltCard className="h-full p-8 sm:p-10">
                    <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-zinc-700/30 to-zinc-500/30 text-ink">
                      <Icon className="size-6" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                      {p.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-ink/70">
                      {p.body}
                    </p>
                  </TiltCard>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Inside CO+I"
              title={
                <>
                  The people who run{" "}
                  <GradientText>the world&rsquo;s cloud.</GradientText>
                </>
              }
              lede="Tens of thousands of engineers, operators, electricians, and scientists across six continents — quietly making sure the cloud just works."
            />
          </RevealOnScroll>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PEOPLE_GALLERY.map((p, i) => (
              <RevealOnScroll key={p.title} delay={i * 0.06}>
                <ImageCard
                  src={p.src}
                  alt={p.title}
                  eyebrow={p.eyebrow}
                  title={p.title}
                  body={p.body}
                  aspect="aspect-[3/4]"
                />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="From the field"
        className="relative px-6 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="From the field"
              title={
                <>
                  A walk through{" "}
                  <GradientText>a working day.</GradientText>
                </>
              }
              lede="Snapshots from the regions, control rooms, and labs where the cloud is actually built and kept alive."
            />
          </RevealOnScroll>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FIELD_MOMENTS.map((m, i) => (
              <RevealOnScroll key={m.title} delay={i * 0.05}>
                <ImageCard
                  src={m.src}
                  alt={m.title}
                  eyebrow={m.eyebrow}
                  title={m.title}
                  body={m.body}
                  aspect="aspect-[4/3]"
                />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Milestones"
              title={
                <>
                  How we got here —{" "}
                  <GradientText>and where we&rsquo;re going.</GradientText>
                </>
              }
              lede="A few of the moments that shaped Microsoft's cloud infrastructure into what it is today."
            />
          </RevealOnScroll>

          <div className="relative mt-16">
            <div
              aria-hidden
              className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-zinc-700/0 via-zinc-500/60 to-zinc-500/0 sm:left-1/2"
            />

            <ul className="space-y-10">
              {ABOUT_TIMELINE.map((item, i) => (
                <RevealOnScroll
                  key={item.year}
                  delay={i * 0.05}
                  className="relative pl-10 sm:pl-0"
                >
                  <div
                    aria-hidden
                    className="absolute left-1.5 top-2 size-3 rounded-full bg-ink shadow-[0_0_18px_rgba(15,15,15,0.35)] sm:left-1/2 sm:-translate-x-1/2"
                  />

                  <div
                    className={`grid gap-6 sm:grid-cols-2 sm:gap-10 ${
                      i % 2 === 1 ? "sm:[&>:first-child]:order-2" : ""
                    }`}
                  >
                    <div
                      className={`text-sm font-medium uppercase tracking-[0.22em] text-ink/60 sm:${
                        i % 2 === 0 ? "text-right" : "text-left"
                      }`}
                    >
                      <GradientText>{item.year}</GradientText>
                    </div>
                    <TiltCard className="p-6 sm:p-8" intensity="default">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
                        {item.body}
                      </p>
                    </TiltCard>
                  </div>
                </RevealOnScroll>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="What's next"
        title="The next decade of cloud is being built right now."
        highlight="cloud is being built right now."
        body="Tour the network, dive into our sustainability work, or jump straight to open roles."
        ctaLabel="See the network"
        ctaHref="/datacenters"
        secondaryLabel="Open roles"
        secondaryHref="/careers"
      />
    </>
  );
}
