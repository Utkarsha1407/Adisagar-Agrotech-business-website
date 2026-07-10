import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DiamondFrame } from "@/components/ui/DiamondFrame";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { CTABanner } from "@/components/sections/CTABanner";
import { values } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Adisagar Agrotech — a premium raisins company built on purity, quality, and reliable B2B supply across India.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A raisins business built on honest quality"
        description="From vineyard partnerships to your warehouse — here's the story and standards behind Adisagar Agrotech."
        image="/images/raisins-crate.jpeg"
      />

      <section className="bg-ivory py-24 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <DiamondFrame
              src="/images/raisins-plate-1.jpeg"
              alt="Premium golden raisins produced by Adisagar Agrotech"
              className="aspect-[4/5] w-full"
            />
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="Naturally sweet, honestly sourced"
              description="Adisagar Agrotech is a premium raisins company supplying golden and green raisins to wholesalers, distributors, retailers, and food manufacturers across India. We built this business around one idea: raisins should taste like what they are — naturally dried grapes, nothing more, nothing less."
            />
            <Reveal delay={0.2}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft/80">
                No preservatives. No artificial additives. Just raisins that
                are naturally rich in iron and a wholesome source of energy —
                processed hygienically and packed consistently, batch after
                batch, so our B2B partners can trust every consignment they
                receive.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-ivory-deep py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Vision &amp; Mission"
            title="What drives us forward"
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <Reveal delay={0.1}>
              <div className="h-full border border-line bg-paper p-9">
                <span className="label-mono text-gold-dark">Vision</span>
                <p className="mt-4 font-display text-xl leading-relaxed text-ink">
                  To be a trusted name in India&apos;s raisins industry, known
                  for purity, nutrition, and consistency in every batch we
                  deliver.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="h-full border border-line bg-paper p-9">
                <span className="label-mono text-gold-dark">Mission</span>
                <p className="mt-4 font-display text-xl leading-relaxed text-ink">
                  To supply premium-quality, preservative-free raisins to
                  wholesalers, distributors, and manufacturers across India —
                  building long-term partnerships through reliability and
                  product integrity.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="What We Stand For"
            title="Our core values"
          />
          <div className="mt-14 grid gap-px overflow-hidden border border-line sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="h-full border border-line bg-paper p-8">
                  <span className="font-mono text-xs text-gold-dark">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg text-ink">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft/75">
                    {v.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Process />

      <section className="relative overflow-hidden bg-ink py-20 sm:py-24">
        <div className="absolute inset-0">
          <Image
            src="/images/bulk-boxes.jpeg"
            alt=""
            fill
            className="object-cover opacity-20"
          />
        </div>
        <Container className="relative text-center">
          <Reveal>
            <p className="mx-auto max-w-2xl font-display text-2xl italic leading-relaxed text-ivory sm:text-3xl">
              &ldquo;From our farms to your trust — every batch of Adisagar
              raisins carries our name, and we don&apos;t take that
              lightly.&rdquo;
            </p>
            <div className="mt-6 text-sm text-ivory/60">
              — Abhinandan Chougule, Proprietor
            </div>
          </Reveal>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
