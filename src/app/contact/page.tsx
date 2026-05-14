import type { Metadata } from "next";
import { Building2, MapPin } from "lucide-react";

import { Hero } from "@/components/ui/Hero";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { ImageCard } from "@/components/ui/ImageCard";
import { RevealOnScroll } from "@/components/effects/RevealOnScroll";
import { NetworkTopology } from "@/components/effects/NetworkTopology";
import { ContactForm } from "@/components/sections/ContactForm";
import { CONTACT_OFFICES, CONTACT_TOPICS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the CO+I team — partnerships, press, sustainability programs, careers, and community questions.",
};

const VISIT_GALLERY = [
  {
    src: "https://picsum.photos/seed/coi-visit-redmond/900/700?grayscale",
    eyebrow: "Redmond, US",
    title: "Headquarters & engineering.",
    body: "Where the rack designs, control planes, and cloud roadmaps come together with the rest of Microsoft.",
  },
  {
    src: "https://picsum.photos/seed/coi-visit-dublin/900/700?grayscale",
    eyebrow: "Dublin, IE",
    title: "Europe operations hub.",
    body: "Operations, energy, and regional engineering for the EMEA fleet — built around our largest European campus.",
  },
  {
    src: "https://picsum.photos/seed/coi-visit-singapore/900/700?grayscale",
    eyebrow: "Singapore, SG",
    title: "APAC operations & design.",
    body: "Asia-Pacific regional teams designing for the climates, grids, and growth of half the world's customers.",
  },
];

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Get in touch"
        title="Let's talk infrastructure."
        highlight="infrastructure."
        subtitle="Partnerships, press, community concerns, sustainability collaborations — drop us a line and we'll route it to the right team."
        backdrop="mesh-violet"
        size="medium"
        media={
          <div className="relative">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] opacity-50 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(15,15,15,0.16), transparent 72%)",
              }}
            />
            <div className="glass relative overflow-hidden rounded-[2rem] p-4 sm:p-6">
              <div className="mb-3 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.24em] text-ink/55">
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 animate-pulse-slow rounded-full bg-ink/80" />
                  Live · CO+I network
                </span>
                <span>9 regions shown</span>
              </div>
              <NetworkTopology />
              <div className="mt-3 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.22em] text-ink/45">
                <span>Latency · medians</span>
                <span className="font-mono tabular-nums text-ink/70">
                  US-E ↔ EU 78ms · EU ↔ AP 142ms
                </span>
              </div>
            </div>
          </div>
        }
      />

      <section className="relative px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_1fr]">
          <RevealOnScroll>
            <ContactForm topics={[...CONTACT_TOPICS]} />
          </RevealOnScroll>

          <div className="space-y-8">
            <RevealOnScroll delay={0.1}>
              <TiltCard className="p-8" intensity="default">
                <div className="text-xs font-medium uppercase tracking-[0.22em] text-ink/50">
                  How we route messages
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  Real humans, <GradientText>real fast.</GradientText>
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink/70">
                  Every message goes to a regional triage team and lands in
                  front of the right specialist within two business days. For
                  press inquiries with a deadline, choose the &ldquo;Media &amp; press&rdquo;
                  topic so we can prioritize.
                </p>
              </TiltCard>
            </RevealOnScroll>

            <RevealOnScroll delay={0.18}>
              <div className="glass rounded-3xl p-8">
                <div className="text-xs font-medium uppercase tracking-[0.22em] text-ink/50">
                  Offices
                </div>
                <ul className="mt-6 space-y-5">
                  {CONTACT_OFFICES.map((o) => (
                    <li
                      key={`${o.city}-${o.country}`}
                      className="flex items-start gap-4"
                    >
                      <span className="glass-thin inline-flex size-10 shrink-0 items-center justify-center rounded-2xl text-zinc-700">
                        <Building2 className="size-4" />
                      </span>
                      <div>
                        <div className="text-base font-semibold text-ink">
                          {o.city}
                          <span className="ml-2 text-sm font-normal text-ink/60">
                            {o.country}
                          </span>
                        </div>
                        <div className="mt-1 inline-flex items-center gap-1.5 text-xs text-ink/50">
                          <MapPin className="size-3" />
                          {o.note}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section
        aria-label="Where we work"
        className="relative px-6 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Where we work"
              title={
                <>
                  Local presence,{" "}
                  <GradientText>global operations.</GradientText>
                </>
              }
              lede="A few of the cities our regional engineering and operations teams call home."
            />
          </RevealOnScroll>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VISIT_GALLERY.map((v, i) => (
              <RevealOnScroll key={v.title} delay={i * 0.06}>
                <ImageCard
                  src={v.src}
                  alt={v.title}
                  eyebrow={v.eyebrow}
                  title={v.title}
                  body={v.body}
                  aspect="aspect-[4/3]"
                />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Disclaimer"
              title={
                <>
                  This is an{" "}
                  <GradientText>unofficial demo.</GradientText>
                </>
              }
              lede="This site is a design exploration built as a learning project. It is not affiliated with, endorsed by, or representative of Microsoft Corporation or its CO+I organization. All numbers, regions, quotes, and roles shown are illustrative."
            />
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
