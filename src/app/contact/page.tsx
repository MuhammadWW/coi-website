import type { Metadata } from "next";
import { Building2, MapPin } from "lucide-react";

import { Hero } from "@/components/ui/Hero";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { RevealOnScroll } from "@/components/effects/RevealOnScroll";
import { ContactForm } from "@/components/sections/ContactForm";
import { CONTACT_OFFICES, CONTACT_TOPICS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the CO+I team — partnerships, press, sustainability programs, careers, and community questions.",
};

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
