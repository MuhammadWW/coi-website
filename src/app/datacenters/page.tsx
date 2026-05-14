import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

import { Hero } from "@/components/ui/Hero";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCard } from "@/components/ui/StatCard";
import { CTASection } from "@/components/ui/CTASection";
import { Marquee } from "@/components/effects/Marquee";
import { RevealOnScroll } from "@/components/effects/RevealOnScroll";
import { ScrollPinSection } from "@/components/effects/ScrollPinSection";
import FlyingPosters from "@/components/effects/FlyingPosters";
import { DatacenterCutaway } from "@/components/effects/DatacenterCutaway";
import Globe from "@/components/effects/Globe";
import { HeroImageCollage } from "@/components/ui/HeroImageCollage";
import { RegionExplorer } from "@/components/sections/RegionExplorer";
import {
  DATACENTER_LAYERS,
  DATACENTER_STATS,
  REGIONS_BY_AREA,
  REGION_NAMES,
} from "@/lib/content";

const POSTER_IMAGES = [
  "https://picsum.photos/seed/coi-east-us/600/600?grayscale",
  "https://picsum.photos/seed/coi-west-eu/600/600?grayscale",
  "https://picsum.photos/seed/coi-japan/600/600?grayscale",
  "https://picsum.photos/seed/coi-aus/600/600?grayscale",
  "https://picsum.photos/seed/coi-india/600/600?grayscale",
  "https://picsum.photos/seed/coi-brazil/600/600?grayscale",
  "https://picsum.photos/seed/coi-canada/600/600?grayscale",
  "https://picsum.photos/seed/coi-uae/600/600?grayscale",
];

export const metadata: Metadata = {
  title: "Datacenters",
  description:
    "From the Arctic Circle to the Australian outback, our regions deliver low-latency, sustainable cloud infrastructure to billions of users.",
};

export default function DatacentersPage() {
  return (
    <>
      <Hero
        eyebrow="The global fleet"
        title="A planet wired for the cloud."
        highlight="wired for the cloud."
        subtitle="60+ regions. 300+ datacenters. Hundreds of subsea cables and a continent of fiber. All engineered to feel like one machine."
        actions={
          <MagneticButton href="#regions" variant="primary">
            Browse regions
            <ArrowRight className="size-4" />
          </MagneticButton>
        }
        backdrop="mesh"
        backdropExtra="datacenter"
        media={
          <HeroImageCollage
            tiles={[
              {
                src: "https://picsum.photos/seed/coi-hero-dc-a/700/900?grayscale",
                alt: "Aerial of a hyperscale datacenter campus at sunrise",
                eyebrow: "Campus",
              },
              {
                src: "https://picsum.photos/seed/coi-hero-dc-b/700/900?grayscale",
                alt: "Hot aisle inside a server hall",
                eyebrow: "Server hall",
              },
              {
                src: "https://picsum.photos/seed/coi-hero-dc-c/900/720?grayscale",
                alt: "Subsea cable being landed at a coastal cable station",
                eyebrow: "Subsea spine",
              },
            ]}
            caption="One fleet. Six continents."
          />
        }
      />

      <section className="relative px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Footprint"
              title={
                <>
                  Coverage that{" "}
                  <GradientText>scales with the world.</GradientText>
                </>
              }
              lede="Our regions are designed to land where customers need data residency, low latency, and sovereign options."
            />
          </RevealOnScroll>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
            {DATACENTER_STATS.map((s, i) => (
              <RevealOnScroll key={s.label} delay={i * 0.08}>
                <StatCard value={s.value} suffix={s.suffix} label={s.label} />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section
        id="regions"
        className="relative scroll-mt-24 px-6 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Regions"
              title={
                <>
                  Pick a region.{" "}
                  <GradientText>Deploy in seconds.</GradientText>
                </>
              }
              lede="A coherent global fleet — yet each region is engineered for its local grid, climate, and data sovereignty needs."
            />
          </RevealOnScroll>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
            <RevealOnScroll delay={0.05}>
              <div className="relative mx-auto aspect-square w-full max-w-[520px]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -z-10 rounded-full opacity-50 blur-3xl"
                  style={{
                    background:
                      "radial-gradient(closest-side, rgba(15,15,15,0.16), transparent 70%)",
                  }}
                />
                <Globe />
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={0.15}>
              <RegionExplorer regions={REGIONS_BY_AREA} />
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section
        aria-label="Inside one datacenter"
        className="relative px-6 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="The blueprint"
              title={
                <>
                  Four layers,{" "}
                  <GradientText>one machine.</GradientText>
                </>
              }
              lede="Every region we operate stacks the same physical primitives — power, cooling, compute, and a roof working as hard as the silicon underneath."
            />
          </RevealOnScroll>

          <RevealOnScroll delay={0.1} className="mt-14">
            <div className="glass-strong relative overflow-hidden rounded-[2rem] p-4 sm:p-8">
              <DatacenterCutaway />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <ScrollPinSection
        heading={
          <>
            <div className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-ink/60">
              Inside a datacenter
            </div>
            <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink sm:text-5xl md:text-6xl">
              Four layers.{" "}
              <GradientText>One coherent machine.</GradientText>
            </h2>
          </>
        }
        panels={[...DATACENTER_LAYERS]}
      />

      <section
        aria-label="Region wall"
        className="relative px-6 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="The fleet"
              title={
                <>
                  Every region.{" "}
                  <GradientText>One canvas.</GradientText>
                </>
              }
              lede="Scroll or drag to glide through a sample of the regions our teams stand up, monitor, and renew every day."
            />
          </RevealOnScroll>
        </div>
        <RevealOnScroll className="mt-14">
          <div className="relative mx-auto h-[640px] max-w-[1400px] overflow-hidden rounded-[2.5rem] border border-ink/[0.06] bg-white/[0.4] backdrop-blur-xl">
            <FlyingPosters
              items={POSTER_IMAGES}
              planeWidth={360}
              planeHeight={460}
              distortion={2.6}
              cameraZ={22}
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-canvas to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-canvas to-transparent" />
          </div>
        </RevealOnScroll>
      </section>

      <section
        aria-label="Region marquee"
        className="relative border-y border-ink/[0.06] bg-white/[0.015] py-6"
      >
        <Marquee items={REGION_NAMES} />
      </section>

      <CTASection
        eyebrow="Build with us"
        title="The next region might be the one you helped deliver."
        highlight="might be the one you helped deliver."
        body="From site selection to liquid cooling to network architecture — we hire across every discipline that touches the metal."
        ctaLabel="See open roles"
        ctaHref="/careers"
        secondaryLabel="Talk to us"
        secondaryHref="/contact"
      />
    </>
  );
}
