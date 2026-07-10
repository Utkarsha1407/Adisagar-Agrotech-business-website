import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DiamondFrame } from "@/components/ui/DiamondFrame";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { products } from "@/lib/data";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Golden and Green Raisins in Grade A and Grade AA (Premium) — bulk and retail-ready packaging for wholesalers, distributors, and manufacturers.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title="Premium raisins, graded for business"
        description="Two product lines, each available in two grades and multiple pack formats — built to serve wholesale, distribution, and manufacturing needs."
        image="/images/pack-teal.jpeg"
      />

      {products.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
          className={`scroll-mt-24 py-24 sm:py-32 ${
            i % 2 === 0 ? "bg-ivory" : "bg-ivory-deep"
          }`}
        >
          <Container className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <Reveal>
                <DiamondFrame
                  src={p.image}
                  alt={p.name}
                  className="aspect-[4/5] w-full"
                />
              </Reveal>
            </div>

            <div className={i % 2 === 1 ? "lg:order-1" : ""}>
              <SectionHeading
                eyebrow={p.localName}
                title={p.name}
                description={p.desc}
              />

              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-wrap gap-2">
                  {p.grades.map((g) => (
                    <span
                      key={g}
                      className="label-mono border border-gold-dark/30 bg-gold/10 px-3 py-1.5 text-gold-dark"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="mt-9 grid gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-soft/60">
                      Key Features
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm text-ink-soft/85">
                          <Check size={15} className="mt-0.5 shrink-0 text-gold-dark" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-soft/60">
                      Packaging Options
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {p.packaging.map((pack) => (
                        <li key={pack} className="flex items-start gap-2.5 text-sm text-ink-soft/85">
                          <Check size={15} className="mt-0.5 shrink-0 text-gold-dark" />
                          {pack}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.32}>
                <div className="mt-9">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-soft/60">
                    Best Suited For
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.applications.map((a) => (
                      <span
                        key={a}
                        className="border border-line bg-paper px-3 py-1.5 text-xs text-ink-soft/80"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.38}>
                <div className="mt-10">
                  <a
                    href={`https://wa.me/919865971008?text=${encodeURIComponent(
                      `Hello Adisagar Agrotech, I'd like a wholesale quote for ${p.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-2 bg-ink px-8 py-4 text-sm font-medium text-ivory transition-colors hover:bg-gold-dark"
                  >
                    Request Quote for {p.name}
                  </a>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>
      ))}

      <section className="bg-ink py-20 text-ivory sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Packaging Formats"
            title="Flexible packaging for every order type"
            description="From retail-ready pouches to wholesale cartons and bulk crates — packaging is matched to your business model."
            tone="ivory"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { img: "/images/pack-green.jpeg", label: "Retail Pouches (250g / 300g)" },
              { img: "/images/pack-maroon-box.jpeg", label: "Bulk Bags & Cartons" },
              { img: "/images/bulk-boxes.jpeg", label: "Wholesale Dispatch Crates" },
            ].map((item) => (
              <Reveal key={item.label}>
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image src={item.img} alt={item.label} fill sizes="30vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                  <div className="absolute bottom-0 p-5 text-sm font-medium text-ivory">
                    {item.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
