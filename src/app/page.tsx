import { ArrowRight, Sparkles, Hammer, Activity, Cpu, Leaf, Network } from "lucide-react";
import { Hero } from "@/components/ui/Hero";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCard } from "@/components/ui/StatCard";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { BentoGrid } from "@/components/ui/BentoGrid";
import { CTASection } from "@/components/ui/CTASection";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { ImageCard } from "@/components/ui/ImageCard";
import { Marquee } from "@/components/effects/Marquee";
import { RevealOnScroll } from "@/components/effects/RevealOnScroll";
import { ScrollPinSection } from "@/components/effects/ScrollPinSection";
import { InfiniteFeed } from "@/components/effects/InfiniteFeed";
import { NetworkTopology } from "@/components/effects/NetworkTopology";
import ShapeBlur from "@/components/effects/ShapeBlur";
import Globe from "@/components/effects/Globe";
import {
  CAPABILITIES,
  HOME_FEATURES,
  HOME_INNOVATIONS,
  HOME_STATS,
  HOME_STORY,
  REGION_NAMES,
  SITE,
} from "@/lib/content";

const FEATURE_ICONS = [Hammer, Activity, Cpu, Leaf, Network] as const;

const SAMPLE_CODE: Array<Array<{ text: string; kind?: "kw" | "fn" | "str" | "num" | "com" | "type" | "punct" | "id" | "op" }>> = [
  [{ text: "// Provision capacity in any of 60+ regions", kind: "com" }],
  [
    { text: "import", kind: "kw" },
    { text: " { " },
    { text: "AzureCloud", kind: "type" },
    { text: " } " },
    { text: "from", kind: "kw" },
    { text: " " },
    { text: '"@azure/coi"', kind: "str" },
    { text: ";", kind: "punct" },
  ],
  [],
  [
    { text: "const", kind: "kw" },
    { text: " " },
    { text: "fleet", kind: "id" },
    { text: " ", kind: "op" },
    { text: "=", kind: "op" },
    { text: " " },
    { text: "await", kind: "kw" },
    { text: " " },
    { text: "AzureCloud", kind: "type" },
    { text: ".", kind: "punct" },
    { text: "deploy", kind: "fn" },
    { text: "({", kind: "punct" },
  ],
  [
    { text: "  region", kind: "id" },
    { text: ": ", kind: "punct" },
    { text: '"westeurope"', kind: "str" },
    { text: ",", kind: "punct" },
  ],
  [
    { text: "  capacity", kind: "id" },
    { text: ": " },
    { text: "{ " },
    { text: "gpus", kind: "id" },
    { text: ": ", kind: "punct" },
    { text: "1024", kind: "num" },
    { text: ", " },
    { text: "memory", kind: "id" },
    { text: ": " },
    { text: '"32TB"', kind: "str" },
    { text: " },", kind: "punct" },
  ],
  [
    { text: "  carbon", kind: "id" },
    { text: ": ", kind: "punct" },
    { text: '"net-negative"', kind: "str" },
    { text: ",", kind: "punct" },
  ],
  [
    { text: "  sla", kind: "id" },
    { text: ": ", kind: "punct" },
    { text: "99.999", kind: "num" },
    { text: ",", kind: "punct" },
  ],
  [{ text: "});", kind: "punct" }],
  [],
  [
    { text: "console", kind: "id" },
    { text: ".", kind: "punct" },
    { text: "log", kind: "fn" },
    { text: "(", kind: "punct" },
    { text: "fleet", kind: "id" },
    { text: ".", kind: "punct" },
    { text: "endpoint", kind: "id" },
    { text: ");", kind: "punct" },
  ],
  [{ text: "// → https://eu-w.fleet.azure.coi", kind: "com" }],
];

const STORY_IMAGES = [
  {
    src: "https://picsum.photos/seed/coi-build/800/600?grayscale",
    eyebrow: "Build",
    title: "Site to live region in months.",
    body: "From greenfield surveying to commissioning the first server rack — our delivery teams move at unprecedented pace.",
  },
  {
    src: "https://picsum.photos/seed/coi-operate/800/600?grayscale",
    eyebrow: "Operate",
    title: "Always on, everywhere.",
    body: "Hundreds of operators run the world's most critical infrastructure 24/7, with autonomous systems watching every watt.",
  },
  {
    src: "https://picsum.photos/seed/coi-renew/800/600?grayscale",
    eyebrow: "Renew",
    title: "Every component, accounted for.",
    body: "Decommissioned hardware is reused, refurbished, or recycled — closing the loop on the cloud's physical layer.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Cloud Operations + Innovation"
        title="Powering the world's cloud."
        highlight="world's cloud."
        subtitle="Cloud Operations + Innovation designs, builds, and runs the global infrastructure powering the cloud — at planetary scale, with sustainability at the core."
        backdropExtra="datacenter"
        actions={
          <>
            <MagneticButton href="/datacenters" variant="primary">
              Explore the network
              <ArrowRight className="size-4" />
            </MagneticButton>
            <MagneticButton href="/about" variant="ghost">
              <Sparkles className="size-4" />
              What we do
            </MagneticButton>
          </>
        }
        media={
          <div className="relative mx-auto aspect-square w-full max-w-[640px]">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 rounded-full opacity-60 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(15,15,15,0.18), transparent 70%)",
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-8 -z-20 rounded-full opacity-50 blur-[80px]"
              style={{
                background:
                  "conic-gradient(from 220deg at 50% 50%, rgba(15,15,15,0.10), rgba(15,15,15,0.02), rgba(15,15,15,0.14), rgba(15,15,15,0.04), rgba(15,15,15,0.10))",
              }}
            />
            <Globe />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 text-[10px] font-medium uppercase tracking-[0.32em] text-ink/40"
            >
              Drag · Spin · Live
            </div>
          </div>
        }
      />

      <section
        aria-label="Capabilities"
        className="relative border-y border-ink/[0.06] bg-white/[0.015] py-6"
      >
        <Marquee items={CAPABILITIES} />
      </section>

      <section
        aria-label="Living interface"
        className="relative px-6 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <div className="glass-strong relative overflow-hidden rounded-[2rem]">
              <div className="grid grid-cols-1 items-center gap-0 md:grid-cols-[1.05fr_1fr]">
                <div className="px-8 py-12 sm:px-12 sm:py-16">
                  <div className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-ink/60">
                    Living interface
                  </div>
                  <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-4xl md:text-5xl">
                    The cloud that{" "}
                    <GradientText>follows the work.</GradientText>
                  </h2>
                  <p className="mt-6 max-w-md text-base leading-relaxed text-ink/75 sm:text-lg">
                    Our infrastructure adapts in real time to the workloads it
                    serves — capacity, cooling, and routing all reshape
                    themselves around demand. Move your cursor to feel it.
                  </p>
                </div>
                <div className="relative h-[320px] sm:h-[420px] md:h-[460px]">
                  <ShapeBlur
                    variation={0}
                    shapeSize={0.55}
                    roundness={0.5}
                    borderSize={0.06}
                    circleSize={0.4}
                    circleEdge={0.6}
                  />
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="relative px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="By the numbers"
              title={
                <>
                  A planetary fleet,{" "}
                  <GradientText>always on.</GradientText>
                </>
              }
              lede="From the Arctic Circle to the Australian outback, our regions deliver low-latency cloud to billions of users — with carbon-conscious operations that keep getting cleaner."
            />
          </RevealOnScroll>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {HOME_STATS.map((s, i) => (
              <RevealOnScroll key={s.label} delay={i * 0.08}>
                <StatCard
                  value={s.value}
                  suffix={s.suffix}
                  label={s.label}
                />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Network backbone"
        className="relative px-6 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="The fabric"
              title={
                <>
                  Always-on backbone.{" "}
                  <GradientText>Sub-millisecond between continents.</GradientText>
                </>
              }
              lede="Subsea cable, terrestrial fiber, custom routing silicon — engineered as one global mesh so a packet from São Paulo to Singapore feels local."
            />
          </RevealOnScroll>

          <RevealOnScroll delay={0.15} className="mt-14">
            <div className="glass-strong relative overflow-hidden rounded-[2rem] p-4 sm:p-8">
              <NetworkTopology />
              <div className="mt-2 grid grid-cols-2 gap-4 px-2 pt-4 sm:grid-cols-4 sm:gap-6">
                {[
                  { v: "1.6", s: "Pbps", l: "Backbone capacity" },
                  { v: "<35", s: "ms", l: "p99 cross-region" },
                  { v: "275+", s: "", l: "Subsea cables" },
                  { v: "165k+", s: "", l: "Fiber miles" },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                      {s.v}
                      <span className="ml-1 text-ink/55">{s.s}</span>
                    </div>
                    <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-ink/45">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="relative px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="What we do"
              title={
                <>
                  Build it. Run it.{" "}
                  <GradientText>Renew it.</GradientText>
                </>
              }
              lede="Four disciplines, one mission: deliver the most reliable, secure, and sustainable cloud infrastructure on Earth."
            />
          </RevealOnScroll>

          <div className="mt-14">
            <BentoGrid cols={3}>
              {HOME_FEATURES.map((f, i) => (
                <RevealOnScroll
                  key={f.title}
                  delay={i * 0.07}
                  className={f.span}
                >
                  <FeatureCard
                    title={f.title}
                    body={f.body}
                    accent={f.accent}
                    index={i}
                    icon={FEATURE_ICONS[i % FEATURE_ICONS.length]}
                  />
                </RevealOnScroll>
              ))}
            </BentoGrid>
          </div>
        </div>
      </section>

      <ScrollPinSection
        heading={
          <>
            <div className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-ink/60">
              From idea to operation
            </div>
            <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink sm:text-5xl md:text-6xl">
              Four steps. <GradientText>Planetary scale.</GradientText>
            </h2>
          </>
        }
        panels={[...HOME_STORY]}
      />

      <section
        aria-label="Story gallery"
        className="relative px-6 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="At a glance"
              title={
                <>
                  Build. Operate.{" "}
                  <GradientText>Renew.</GradientText>
                </>
              }
              lede="A look inside the three rhythms that keep the cloud running — from first concrete poured to the last server retired."
            />
          </RevealOnScroll>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {STORY_IMAGES.map((s, i) => (
              <RevealOnScroll key={s.title} delay={i * 0.07}>
                <ImageCard
                  src={s.src}
                  alt={s.title}
                  eyebrow={s.eyebrow}
                  title={s.title}
                  body={s.body}
                />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Built like an API"
        className="relative px-6 py-24 sm:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
          <RevealOnScroll>
            <div className="text-xs font-medium uppercase tracking-[0.24em] text-ink/55">
              Built like an API
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-4xl md:text-5xl">
              The fleet,{" "}
              <GradientText>one call away.</GradientText>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/70 sm:text-lg">
              Every region we operate is one declarative call away — capacity,
              SLA targets, sovereignty constraints, and even the carbon profile
              are first-class properties. No tickets. No procurement loops.
              Just infrastructure as a primitive.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:max-w-md">
              {[
                { v: "<60s", l: "Provisioning" },
                { v: "200+", l: "API resources" },
              ].map((s) => (
                <div key={s.l} className="glass rounded-2xl px-4 py-3">
                  <div className="font-display text-2xl font-semibold tracking-tight text-ink">
                    {s.v}
                  </div>
                  <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-ink/45">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
          <RevealOnScroll delay={0.15}>
            <CodeBlock
              filename="deploy.ts"
              language="TypeScript"
              lines={SAMPLE_CODE}
            />
          </RevealOnScroll>
        </div>
      </section>

      <section
        aria-label="Sustainability teaser"
        className="relative isolate overflow-hidden px-6 py-24 sm:py-32"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-80"
        >
          <div className="absolute -left-1/4 top-1/2 h-[60vmax] w-[60vmax] -translate-y-1/2 rounded-full opacity-60 blur-3xl animate-blob-1"
            style={{ background: "radial-gradient(closest-side, rgba(15,15,15,0.55), transparent 70%)" }}
          />
          <div className="absolute -right-1/4 top-1/3 h-[55vmax] w-[55vmax] rounded-full opacity-50 blur-3xl animate-blob-2"
            style={{ background: "radial-gradient(closest-side, rgba(15,15,15,0.45), transparent 70%)" }}
          />
        </div>
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <div className="glass-strong relative overflow-hidden rounded-[2rem] p-8 sm:p-14">
              <div className="grid items-center gap-10 md:grid-cols-2">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-ink/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-zinc-700">
                    <span className="size-1.5 rounded-full bg-ink" />
                    The 2030 promise
                  </div>
                  <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
                    Carbon negative.{" "}
                    <GradientText variant="emerald">Water positive.</GradientText>{" "}
                    Zero waste.
                  </h2>
                  <p className="mt-6 max-w-xl text-base text-ink/75 sm:text-lg">
                    Every datacenter we build operates against this promise.
                    Renewables matched. Water replenished. Hardware returned to
                    service, not landfill.
                  </p>
                  <div className="mt-8">
                    <MagneticButton href="/sustainability" variant="primary">
                      Our commitments
                      <ArrowRight className="size-4" />
                    </MagneticButton>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { v: 100, s: "%", l: "Renewables matched" },
                    { v: 1.4, s: "B L", l: "Water replenished" },
                    { v: 90, s: "%", l: "Waste diverted" },
                    { v: 11, s: "k+", l: "Components reused" },
                  ].map((s) => (
                    <StatCard
                      key={s.l}
                      value={s.v}
                      suffix={s.s}
                      label={s.l}
                      decimals={s.v % 1 === 0 ? 0 : 1}
                    />
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section
        aria-label="Regions"
        className="relative border-y border-ink/[0.06] bg-white/[0.015] py-6"
      >
        <Marquee items={REGION_NAMES} reverse speed="slow" />
      </section>

      <section className="relative px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Latest innovations"
                title={
                  <>
                    A feed that{" "}
                    <GradientText>never stops.</GradientText>
                  </>
                }
                lede="Engineering, energy, and sustainability breakthroughs ship every week. Keep scrolling — it really is endless."
                className="!max-w-2xl"
              />
              <div className="text-xs uppercase tracking-[0.2em] text-ink/40">
                Streaming live · Demo content
              </div>
            </div>
          </RevealOnScroll>

          <div className="mt-12">
            <InfiniteFeed pool={HOME_INNOVATIONS} initial={6} step={4} />
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Join the team"
        title="Engineer the cloud at planetary scale."
        highlight="planetary scale."
        body={`Build, operate, and reinvent the infrastructure behind ${SITE.longName}.`}
        ctaLabel="See open roles"
        ctaHref="/careers"
        secondaryLabel="Talk to us"
        secondaryHref="/contact"
      />
    </>
  );
}
