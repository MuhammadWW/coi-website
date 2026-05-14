import type { Metadata } from "next";
import { ArrowRight, Droplets, Leaf, Recycle, TreePine } from "lucide-react";

import { Hero } from "@/components/ui/Hero";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCard } from "@/components/ui/StatCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { ImageCard } from "@/components/ui/ImageCard";
import { CTASection } from "@/components/ui/CTASection";
import { HeroImageCollage } from "@/components/ui/HeroImageCollage";
import { RevealOnScroll } from "@/components/effects/RevealOnScroll";
import { Sparkline } from "@/components/effects/Sparkline";
import {
  SUSTAINABILITY_INNOVATIONS,
  SUSTAINABILITY_PILLARS,
  SUSTAINABILITY_STATS,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Sustainability",
  description:
    "Carbon negative. Water positive. Zero waste. By 2030 â€” and engineered into every region we build.",
};

const PILLAR_ICONS = [Leaf, Droplets, Recycle, TreePine] as const;

const TRAJECTORIES = [
  {
    title: "Renewables matched",
    suffix: "%",
    end: "100%",
    target: 1,
    values: [42, 48, 55, 60, 64, 71, 79, 86, 92, 96, 100],
    caption: "FY15 â†’ FY25 Â· matched on a 100/100/0 basis",
  },
  {
    title: "Water replenished",
    suffix: "M L",
    end: "1.4B L",
    target: 0.95,
    values: [80, 110, 145, 195, 260, 360, 510, 720, 940, 1180, 1400],
    caption: "FY15 â†’ FY25 Â· cumulative water returned",
  },
  {
    title: "Waste diverted",
    suffix: "%",
    end: "90%+",
    target: 0.92,
    values: [42, 47, 53, 58, 64, 69, 75, 79, 83, 87, 91],
    caption: "FY15 â†’ FY25 Â· circular hardware programs",
  },
] as const;

const FIELD_IMAGES = [
  {
    src: "https://picsum.photos/seed/coi-solar/800/600?grayscale",
    eyebrow: "On-site renewables",
    title: "Solar arrays sized for the campus.",
    body: "Roof, ground, and adjacent leases combine to power campuses with on-site generation that ramps with the load.",
  },
  {
    src: "https://picsum.photos/seed/coi-water/800/600?grayscale",
    eyebrow: "Adiabatic cooling",
    title: "Cooling that uses 95% less water.",
    body: "Outside-air designs, tuned region by region, mean we only fall back to evaporation on the hottest days of the year.",
  },
  {
    src: "https://picsum.photos/seed/coi-circular/800/600?grayscale",
    eyebrow: "Circular hardware",
    title: "Servers that get a second life.",
    body: "Decommissioned components are tested, refurbished, and routed to internal reuse, partner refurb, or recycling â€” never landfill.",
  },
];

export default function SustainabilityPage() {
  return (
    <>
      <Hero
        eyebrow="The 2030 promise"
        title="Carbon negative. Water positive. Zero waste."
        highlight="Water positive."
        subtitle="Every datacenter we operate runs against this promise. Every new region we build ratchets the bar higher."
        actions={
          <MagneticButton href="#pillars" variant="primary">
            Read the commitments
            <ArrowRight className="size-4" />
          </MagneticButton>
        }
        backdrop="aurora-emerald"
        media={
          <HeroImageCollage
            tiles={[
              {
                src: "https://picsum.photos/seed/coi-hero-sus-a/700/900?grayscale",
                alt: "Solar panels stretching toward the horizon at a campus power site",
                eyebrow: "Solar",
              },
              {
                src: "https://picsum.photos/seed/coi-hero-sus-b/700/900?grayscale",
                alt: "Wind turbines silhouetted against a clear sky",
                eyebrow: "Wind",
              },
              {
                src: "https://picsum.photos/seed/coi-hero-sus-c/900/720?grayscale",
                alt: "Forested watershed near a CO+I water-replenishment project",
                eyebrow: "Water + land",
              },
            ]}
            glow="rgba(20,80,55,0.22)"
            caption="Every watt. Every drop."
          />
        }
      />

      <section
        id="pillars"
        className="relative scroll-mt-24 px-6 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Four pillars"
              title={
                <>
                  Engineered into{" "}
                  <GradientText variant="emerald">every watt and every drop.</GradientText>
                </>
              }
              lede="Sustainability isn't a marketing layer â€” it's a constraint we design against, measured at every site."
            />
          </RevealOnScroll>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {SUSTAINABILITY_PILLARS.map((p, i) => {
              const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length];
              return (
                <RevealOnScroll key={p.title} delay={i * 0.06}>
                  <TiltCard
                    className="h-full p-8 sm:p-10"
                    spotlightColor="rgba(15,15,15,0.35)"
                  >
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full opacity-50 blur-3xl bg-gradient-to-br from-zinc-700 to-zinc-900"
                    />
                    <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-zinc-700/30 to-zinc-900/30 text-zinc-700">
                      <Icon className="size-6" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                      {p.title}
                    </h3>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-ink/75">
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
              eyebrow="Numbers we publish"
              title={
                <>
                  Progress is measured{" "}
                  <GradientText variant="emerald">in numbers.</GradientText>
                </>
              }
              lede="A snapshot of where we are today â€” illustrative for this demo, but representative of the metrics CO+I tracks publicly."
            />
          </RevealOnScroll>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {SUSTAINABILITY_STATS.map((s, i) => (
              <RevealOnScroll key={s.label} delay={i * 0.07}>
                <StatCard
                  value={s.value}
                  suffix={s.suffix}
                  label={s.label}
                  decimals={"decimals" in s ? s.decimals : 0}
                />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Trajectories"
        className="relative px-6 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Trajectories"
              title={
                <>
                  Every metric{" "}
                  <GradientText variant="emerald">
                    bending toward the promise.
                  </GradientText>
                </>
              }
              lede="A decade of compounding, monitored at every site and reported every year."
            />
          </RevealOnScroll>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {TRAJECTORIES.map((t, i) => (
              <RevealOnScroll key={t.title} delay={i * 0.07}>
                <div className="glass relative h-full overflow-hidden rounded-2xl p-7 sm:p-8">
                  <div className="text-xs font-medium uppercase tracking-[0.22em] text-ink/45">
                    {t.title}
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <div className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                      {t.end}
                    </div>
                    <div className="text-xs font-medium uppercase tracking-[0.18em] text-ink/45">
                      today
                    </div>
                  </div>
                  <div className="mt-6">
                    <Sparkline
                      values={[...t.values]}
                      targetRatio={t.target}
                      caption={t.caption}
                    />
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Field programs"
        className="relative px-6 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="On the ground"
              title={
                <>
                  Programs running{" "}
                  <GradientText variant="emerald">today.</GradientText>
                </>
              }
              lede="A few of the field programs already paying down our 2030 commitment."
            />
          </RevealOnScroll>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {FIELD_IMAGES.map((img, i) => (
              <RevealOnScroll key={img.title} delay={i * 0.07}>
                <ImageCard
                  src={img.src}
                  alt={img.title}
                  eyebrow={img.eyebrow}
                  title={img.title}
                  body={img.body}
                />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Innovations"
              title={
                <>
                  How we get there â€”{" "}
                  <GradientText variant="emerald">faster, cleaner, smarter.</GradientText>
                </>
              }
              lede="A handful of the engineering programs that compound into our 2030 commitments."
            />
          </RevealOnScroll>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SUSTAINABILITY_INNOVATIONS.map((item, i) => (
              <RevealOnScroll key={item.title} delay={i * 0.05}>
                <TiltCard
                  className="h-full p-7 sm:p-8"
                  spotlightColor="rgba(15,15,15,0.3)"
                  intensity="thin"
                >
                  <div className="text-xs font-medium uppercase tracking-[0.22em] text-ink/40">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
                    {item.body}
                  </p>
                </TiltCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden px-6 py-32 sm:py-40">
        <div className="mx-auto max-w-5xl text-center">
          <RevealOnScroll>
            <p className="font-display text-3xl leading-[1.1] tracking-tight text-ink sm:text-5xl md:text-6xl">
              &ldquo;Cloud computing should give back{" "}
              <GradientText variant="emerald">more than it takes</GradientText>{" "}
              from the planet &mdash; and that&rsquo;s not a slogan, it&rsquo;s a design constraint.&rdquo;
            </p>
            <p className="mt-8 text-sm font-medium uppercase tracking-[0.24em] text-ink/50">
              The CO+I Sustainability team
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <CTASection
        eyebrow="Get involved"
        title="Help us close the loop."
        highlight="close the loop."
        body="We hire across energy, water, materials, and circular hardware. Bring your discipline to a planetary-scale problem."
        ctaLabel="See open roles"
        ctaHref="/careers"
        secondaryLabel="Contact sustainability"
        secondaryHref="/contact"
      />
    </>
  );
}
