import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DiamondFrame } from "@/components/ui/DiamondFrame";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "lucide-react";
import { values } from "@/lib/data";

export function AboutTeaser() {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <Container className="grid gap-16 lg:grid-cols-2 lg:items-center">
        <div className="order-2 lg:order-1">
          <SectionHeading
            eyebrow="About Adisagar Agrotech"
            title="Grown with care. Dried by nature. Trusted by business."
            description="Adisagar Agrotech is a premium raisins company built on one principle: honest, natural quality. Our golden and green raisins are naturally dried, hygienically processed, and packed without a single preservative — rich in iron and a natural source of energy for every buyer who serves it forward."
          />

          <Reveal delay={0.2}>
            <ul className="mt-9 grid gap-5 sm:grid-cols-2">
              {values.slice(0, 4).map((v) => (
                <li key={v.title} className="border-l-2 border-gold pl-4">
                  <div className="font-display text-base text-ink">{v.title}</div>
                  <div className="mt-1 text-sm leading-relaxed text-ink-soft/75">
                    {v.desc}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-10">
              <Button href="/about" variant="secondary" size="lg" icon={<ArrowUpRight size={16} />}>
                More About Us
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal className="order-1 lg:order-2" delay={0.1}>
          <DiamondFrame
            src="/images/raisins-plate-2.jpeg"
            alt="Adisagar Agrotech golden raisins, naturally dried"
            className="aspect-[4/5] w-full"
          />
        </Reveal>
      </Container>
    </section>
  );
}
