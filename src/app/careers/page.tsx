import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";

import { Hero } from "@/components/ui/Hero";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { BentoGrid } from "@/components/ui/BentoGrid";
import { CTASection } from "@/components/ui/CTASection";
import { ImageCard } from "@/components/ui/ImageCard";
import { HeroImageCollage } from "@/components/ui/HeroImageCollage";
import { RevealOnScroll } from "@/components/effects/RevealOnScroll";
import { CAREER_OPENINGS, CAREER_REASONS, CAREER_TEAMS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Engineer the cloud at planetary scale. Open roles across site engineering, hardware, energy, construction, security, and software.",
};

const TEAMS_GALLERY = [
  {
    src: "https://picsum.photos/seed/coi-careers-software/900/700?grayscale",
    eyebrow: "Software",
    title: "Control planes that run the metal.",
    body: "Distributed systems, telemetry pipelines, and the self-healing automation that turns racks into a single declarative cloud.",
  },
  {
    src: "https://picsum.photos/seed/coi-careers-hardware/900/700?grayscale",
    eyebrow: "Hardware",
    title: "Custom silicon, custom racks.",
    body: "Boards, accelerators, cooling loops — designed so every watt and every cycle behaves the way Azure needs it to.",
  },
  {
    src: "https://picsum.photos/seed/coi-careers-energy/900/700?grayscale",
    eyebrow: "Energy",
    title: "Bring new clean power online.",
    body: "Long-duration storage, renewables PPAs, grid balancing — engineering the grid we draw from, not just buying off it.",
  },
  {
    src: "https://picsum.photos/seed/coi-careers-construction/900/700?grayscale",
    eyebrow: "Construction",
    title: "Stand up gigawatt campuses.",
    body: "Site selection, civil works, switchgear, commissioning — everything between a hole in the ground and first packet.",
  },
  {
    src: "https://picsum.photos/seed/coi-careers-security/900/700?grayscale",
    eyebrow: "Security",
    title: "Trust, designed in at the layer below software.",
    body: "Physical, supply-chain, and operational security across every region — the hardest part of running the world's cloud.",
  },
  {
    src: "https://picsum.photos/seed/coi-careers-network/900/700?grayscale",
    eyebrow: "Network",
    title: "Light fiber for our own latency budget.",
    body: "Subsea, terrestrial, metro. We design, build, and operate the optical and packet networks that knit regions together.",
  },
];

export default function CareersPage() {
  return (
    <>
      <Hero
        eyebrow="Build with CO+I"
        title="Engineer the cloud at planetary scale."
        highlight="planetary scale."
        subtitle="From custom silicon to gigawatt campuses, you'll work on the problems no one else gets to touch — alongside the people who keep the world's cloud humming."
        actions={
          <MagneticButton href="#openings" variant="primary">
            See open roles
            <ArrowRight className="size-4" />
          </MagneticButton>
        }
        backdrop="aurora-violet"
        backdropExtra="datacenter"
        media={
          <HeroImageCollage
            tiles={[
              {
                src: "https://picsum.photos/seed/coi-hero-careers-a/700/900?grayscale",
                alt: "Engineer routing fiber inside a server hall",
                eyebrow: "On the floor",
              },
              {
                src: "https://picsum.photos/seed/coi-hero-careers-b/700/900?grayscale",
                alt: "Hardware lab with custom racks under test",
                eyebrow: "Hardware lab",
              },
              {
                src: "https://picsum.photos/seed/coi-hero-careers-c/900/720?grayscale",
                alt: "Construction crew on a new datacenter campus",
                eyebrow: "New regions",
              },
            ]}
            caption="Where the next decade of cloud is built."
          />
        }
      />

      <section className="relative px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Why CO+I"
              title={
                <>
                  Three reasons engineers{" "}
                  <GradientText>spend a career here.</GradientText>
                </>
              }
              lede="Most teams build for users. We build the metal users will run on for the next decade."
            />
          </RevealOnScroll>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {CAREER_REASONS.map((r, i) => (
              <RevealOnScroll key={r.title} delay={i * 0.07}>
                <SpotlightCard
                  className="h-full"
                  spotlightColor="rgba(15, 15, 15, 0.14)"
                >
                  <div className="text-xs font-medium uppercase tracking-[0.22em] text-ink/40">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {r.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-ink/70">
                    {r.body}
                  </p>
                </SpotlightCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Teams"
              title={
                <>
                  Six disciplines.{" "}
                  <GradientText>One mission.</GradientText>
                </>
              }
              lede="Whatever your craft, there's a team here that can put it to work at planetary scale."
            />
          </RevealOnScroll>

          <div className="mt-14">
            <BentoGrid cols={3}>
              {CAREER_TEAMS.map((team, i) => (
                <RevealOnScroll
                  key={team.title}
                  delay={i * 0.05}
                  className={team.span}
                >
                  <TiltCard className="h-full p-7 sm:p-8">
                    <div className="text-xs font-medium uppercase tracking-[0.22em] text-ink/40">
                      Team {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                      {team.title}
                    </h3>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-ink/75">
                      {team.body}
                    </p>
                  </TiltCard>
                </RevealOnScroll>
              ))}
            </BentoGrid>
          </div>
        </div>
      </section>

      <section
        aria-label="Teams in motion"
        className="relative scroll-mt-24 px-6 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Teams in motion"
              title={
                <>
                  Pictures from{" "}
                  <GradientText>where the work happens.</GradientText>
                </>
              }
              lede="Six disciplines, one mission — here's what a Tuesday looks like across them."
            />
          </RevealOnScroll>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEAMS_GALLERY.map((t, i) => (
              <RevealOnScroll key={t.title} delay={i * 0.05}>
                <ImageCard
                  src={t.src}
                  alt={t.title}
                  eyebrow={t.eyebrow}
                  title={t.title}
                  body={t.body}
                  aspect="aspect-[4/3]"
                />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section
        id="openings"
        className="relative scroll-mt-24 px-6 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Open roles"
              title={
                <>
                  A few of the roles{" "}
                  <GradientText>we&rsquo;re hiring for.</GradientText>
                </>
              }
              lede="Illustrative postings for this demo. Real listings update constantly across our global teams."
            />
          </RevealOnScroll>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {CAREER_OPENINGS.map((role, i) => (
              <RevealOnScroll key={role.role} delay={i * 0.05}>
                <a
                  href="#"
                  className="group block"
                  data-cursor="hover"
                  aria-label={`${role.role}, ${role.location}`}
                >
                  <TiltCard className="h-full p-6 sm:p-8" intensity="default">
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                          {role.role}
                        </h3>
                        <div className="mt-3 inline-flex items-center gap-2 text-sm text-ink/60">
                          <MapPin className="size-4" />
                          {role.location}
                        </div>
                      </div>
                      <span className="glass-thin inline-flex size-10 shrink-0 items-center justify-center rounded-full text-ink/80 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-ink group-hover:text-canvas">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </div>
                  </TiltCard>
                </a>
              </RevealOnScroll>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        eyebrow="Don't see your role?"
        title="We're always looking for engineers who think in gigawatts."
        highlight="think in gigawatts."
        body="Tell us what you'd build. We'll find the team that needs it."
        ctaLabel="Get in touch"
        ctaHref="/contact"
        secondaryLabel="About CO+I"
        secondaryHref="/about"
      />
    </>
  );
}
