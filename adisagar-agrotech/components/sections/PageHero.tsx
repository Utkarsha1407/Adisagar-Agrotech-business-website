import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink pt-20">
      <div className="absolute inset-0">
        <Image src={image} alt="" fill priority className="object-cover opacity-[0.2]" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink to-ink" />
      </div>
      <Container className="relative z-10 py-24 sm:py-28">
        <Reveal>
          <div className="label-mono mb-5 flex items-center gap-3 text-gold-light">
            <span className="diamond-divider" />
            {eyebrow}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="max-w-2xl font-display text-4xl leading-[1.1] tracking-tight text-ivory sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/70">
              {description}
            </p>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
