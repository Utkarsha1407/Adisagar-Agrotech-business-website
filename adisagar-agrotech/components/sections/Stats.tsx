import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { stats } from "@/lib/data";

export function Stats() {
  return (
    <section className="border-y border-line bg-paper">
      <Container className="grid grid-cols-2 divide-x divide-line lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="px-6 py-12 text-center">
              <div className="font-display text-3xl text-gold-dark sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-2 text-xs uppercase tracking-wide text-ink-soft/70 sm:text-sm">
                {s.label}
              </div>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
