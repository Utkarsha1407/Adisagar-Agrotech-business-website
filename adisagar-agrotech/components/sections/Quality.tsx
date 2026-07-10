import Image from "next/image";
import { ShieldCheck, Leaf, Droplet, Zap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const nutrition = [
  { label: "Serving Size", value: "28g (1 oz)" },
  { label: "Energy", value: "291 kcal" },
  { label: "Carbohydrate", value: "79 g" },
  { label: "Natural Sugar", value: "59 g" },
  { label: "Protein", value: "3.1 g" },
  { label: "Fat", value: "0.5 g" },
  { label: "Fiber", value: "3.7 g" },
  { label: "Iron", value: "2.1 mg" },
  { label: "Calcium", value: "50 mg" },
];

const badges = [
  { icon: Leaf, label: "100% Natural" },
  { icon: Zap, label: "Energy Booster" },
  { icon: Droplet, label: "Rich in Iron" },
  { icon: ShieldCheck, label: "No Preservatives" },
];

export function Quality() {
  return (
    <section className="bg-ivory-deep py-24 sm:py-32">
      <Container className="grid gap-16 lg:grid-cols-2 lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Our Quality Commitment"
            title="Nothing added. Nothing hidden."
            description="Every batch of Adisagar raisins is naturally dried and hygienically packed without preservatives or artificial additives — so what you sell is exactly what nature made."
          />

          <Reveal delay={0.15}>
            <div className="mt-9 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {badges.map((b) => (
                <div
                  key={b.label}
                  className="flex flex-col items-center gap-2.5 border border-line bg-paper px-3 py-6 text-center"
                >
                  <b.icon size={22} className="text-gold-dark" strokeWidth={1.5} />
                  <span className="text-xs font-medium text-ink-soft">
                    {b.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/images/bulk-boxes.jpeg"
                alt="Adisagar raisins packed in wholesale cartons ready for dispatch"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="border border-line bg-paper p-8 sm:p-10">
            <div className="label-mono text-gold-dark">Nutrition Facts (Approx.)</div>
            <h3 className="mt-2 font-display text-2xl text-ink">
              Per Serving — Adisagar Raisins
            </h3>
            <div className="mt-6 divide-y divide-line font-mono text-sm">
              {nutrition.map((n) => (
                <div key={n.label} className="flex items-center justify-between py-3">
                  <span className="text-ink-soft/70">{n.label}</span>
                  <span className="font-medium text-ink">{n.value}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-ink-soft/55">
              Ingredients: Raisins (Kishmish). Store in a cool &amp; dry
              place. Values are approximate and may vary slightly by batch.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
