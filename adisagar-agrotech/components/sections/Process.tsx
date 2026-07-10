import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/lib/data";

export function Process() {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="From Vineyard to Warehouse"
          title="Our process, start to finish"
          description="Every batch of Adisagar raisins follows the same disciplined journey — five stages that turn fresh grapes into a supply-ready product for your business."
        />

        <div className="mt-16 grid gap-0 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.08}>
              <div className="relative border-t border-line py-8 pr-6 lg:border-t-0 lg:border-l lg:pl-7 lg:pt-1">
                <span className="font-mono text-xs tracking-widest text-gold-dark">
                  {s.step}
                </span>
                <h3 className="mt-3 font-display text-lg text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft/75">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
